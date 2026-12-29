import json

import pytest

from streamclipper import screen
from streamclipper.dashboard.jobs import build_screen_argv, validate_options
from streamclipper.util import ToolError


def _words(start, n, step=0.5):
    return [{"w": "já.", "s": start + i * step, "e": start + i * step + 0.4} for i in range(n)]


def test_picks_snap_to_words_and_drop_overlaps_short_ones_and_ass_syntax():
    words = _words(10.0, 120)
    answer = "text " + json.dumps(
        {
            "clips": [
                {"start": 10, "end": 30, "title": ["olá {\\b1}", "você"], "score": 90},
                {"start": 20, "end": 40, "title": ["overlap"], "score": 80},
                {"start": 50, "end": 52, "title": ["short"], "score": 70},
                {"start": 500, "end": 540, "title": ["outside"], "score": 60},
            ]
        }
    )
    picks = screen.parse_picks(answer, words, 5)
    assert len(picks) == 1
    assert picks[0]["start"] == 10.0 and picks[0]["title"] == ["OLÁ B1", "VOCÊ"]
    with pytest.raises(ToolError):
        screen.parse_picks("sorry", words, 5)


def test_long_pauses_are_shortened():
    words = _words(0.0, 4) + _words(20.0, 4)
    _, segs = screen.speech_segments(words, 0.0, 30.0)
    assert len(segs) == 2 and sum(b - a for a, b in segs) < 6


def test_title_and_captions_stay_in_the_instagram_safe_area():
    g = screen.layout((1290, 738, 540, 300), 1920, 1080)
    assert screen.TITLE_Y - 70 >= 285 and g["top"] >= screen.TITLE_Y + 200
    assert g["top"] + g["screen_h"] + g["cam_h"] <= 1920 and g["cap_y"] <= 1635
    ass = screen.build_ass(_words(0.0, 3), [[0.0, 2.0]], ["TÍTULO"], g["cap_y"])
    assert "\\pos(540,360)" in ass and "JÁ." in ass


def test_screen_job_argv_needs_a_file(tmp_path):
    opts = validate_options({"mode": "screen", "max_clips": 8, "language": "pt"})
    argv = build_screen_argv("C:/v.mp4", opts, tmp_path)
    assert argv[0] == "screen-clips" and argv[argv.index("--max-clips") + 1] == "8"
    with pytest.raises(ToolError):
        build_screen_argv("https://twitch.tv/x", opts, tmp_path)


def test_chat_avatars_are_not_a_webcam():
    assert screen.is_cam_face([0.3, 0.2, 0.6, 0.8])
    assert not screen.is_cam_face([0.05, 0.4, 0.1, 0.5])
