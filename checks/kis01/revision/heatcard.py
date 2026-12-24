"""A surprise random card for adding up the heat in the Star Map flight log. Once for each child."""


def apply(html: str) -> str:
    old = """   starView=mountStarMap($('actions'),d,roomArt.dockShip,()=>{
     save();
"""
    assert html.count(old) == 1
    return html.replace(old, old + "     if(d.filled)awardOnce('For adding up all the heat in your flight log.');\n")
