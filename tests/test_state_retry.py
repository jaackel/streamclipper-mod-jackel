from streamclipper import state
from streamclipper.captions.styles import apply_case
from streamclipper.story import _hook_case


def test_upper_case_covers_accented_latin_letters():
    assert apply_case("já está, você", "upper") == "JÁ ESTÁ, VOCÊ"
    assert _hook_case("não é") == "NÃO É"
    assert apply_case("é NÃO", "title") == "É Não"


def test_write_json_atomic_retries_while_the_file_is_locked(tmp_path, monkeypatch):
    real, calls = state.os.replace, []

    def locked_twice(a, b):
        calls.append(1)
        if len(calls) < 3:
            raise PermissionError("in use")
        real(a, b)

    monkeypatch.setattr(state.os, "replace", locked_twice)
    state.write_json_atomic(tmp_path / "a.json", {"ok": 1})
    assert len(calls) == 3 and (tmp_path / "a.json").read_text(encoding="utf-8").strip().startswith("{")
