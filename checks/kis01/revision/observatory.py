"""The Survey Room is now the Observatory. Room keys and saved card reasons stay."""


def apply(html: str) -> str:
    kept = "on all three Star Map flights in the Survey Room.'"
    assert html.count(kept) == 1
    html = html.replace(kept, "/*KEEP*/")
    assert html.count("Survey Room") == 13, html.count("Survey Room")
    html = html.replace("The Survey Room", "The Observatory").replace("Survey Room", "Observatory")
    assert html.count("Fly the Star Map in Survey.") == 1
    html = html.replace("Fly the Star Map in Survey.", "Fly the Star Map in the Observatory.")
    return html.replace("/*KEEP*/", kept)
