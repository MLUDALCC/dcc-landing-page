/* Supporter names for our-supporters.html.
   Add a name only after the donor has agreed to be listed, spelled exactly as they want it
   (e.g. "The Smith Family"). Anyone who checked the opt-out box is listed only as "Anonymous" (with a count), never by name. Never include gift amounts.
   Order does not matter here: the page puts "Anonymous" entries first, then sorts everyone else A-Z
   (ignoring a leading "The"). For a name that should sort by surname, use {name: "Andi & Cash Shurley", sort: "Shurley"}.
   founding -- gifts received through February 28, 2027.
   inaugural -- gifts received March 1, 2027 through the end of the 2027/28 season. */
window.DCC_SUPPORTERS = {
  founding: [
    "Anonymous (3)",
    "Central Market",
    {name: "Cindy & Alan Chew", sort: "Chew"},
    "Greenberg Traurig, LLP",
    {name: "Margot Perot and Family", sort: "Perot"}
  ],
  inaugural: []
};
