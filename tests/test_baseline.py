import pytest

from summittime.baseline import naismith_minutes


def test_naismith_known_example():
    assert naismith_minutes(10, 600) == pytest.approx(180)


def test_naismith_rejects_negative_inputs():
    with pytest.raises(ValueError, match="non-negative"):
        naismith_minutes(-1, 100)

