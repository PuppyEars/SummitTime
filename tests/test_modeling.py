import pandas as pd

from summittime.modeling import split_activities


def _dataset():
    return pd.DataFrame(
        {
            "activity_id": ["a", "a", "b", "c", "d", "e"],
            "activity_date": pd.to_datetime(
                [
                    "2026-01-01",
                    "2026-01-01",
                    "2026-02-01",
                    "2026-03-01",
                    "2026-04-01",
                    "2026-05-01",
                ],
                utc=True,
            ),
        }
    )


def test_grouped_split_has_no_activity_overlap():
    split = split_activities(_dataset(), strategy="grouped", test_size=0.3)
    assert set(split.train.activity_id).isdisjoint(split.test.activity_id)


def test_chronological_split_keeps_newest_activity_for_test():
    split = split_activities(_dataset(), strategy="chronological", test_size=0.2)
    assert "e" in set(split.test.activity_id)
    assert set(split.train.activity_id).isdisjoint(split.test.activity_id)

