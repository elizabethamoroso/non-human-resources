// All jokes live here. {n} name, {They}/{they} subject, {them} object, {their} possessive.
// l = checkbox label, k = goal, r = result, i = incident, p = improvement goal
const CONTENT = {
  cat: {
    titles: ["Senior Nap Associate", "Director of Windowsills", "Head of Nighttime Operations", "Lead Cardboard Analyst", "Vice President of Judgment"],
    dept: "Feline Resources",
    bad: [
      { l: "Pushes things off tables", k: "Leave objects where they are", r: "Moved 41 objects to the floor", i: "A glass of water was on the counter. {n} looked at the glass. {n} looked at the supervisor. The supervisor said no. The glass is no longer on the counter.", p: "Walk past one (1) glass without touching it. Eye contact during the attempt will count against {them}." },
      { l: "Screams at 4 a.m.", k: "Professional communication", r: "Daily, 4:07 a.m., no agenda", i: "{n} called an all-staff meeting at 4:07 a.m. Attendance was mandatory. There was no agenda. {n} left after two minutes.", p: "Hold all meetings after sunrise. State a reason for the meeting." },
      { l: "Says nobody fed them", k: "Accurate expense claims", r: "Filed 2 breakfast claims per day", i: "At 7:15 a.m. {n} received breakfast from one member of staff. At 7:40 a.m. {n} told another that no breakfast had occurred. Payroll has been paying both claims since March.", p: "Disclose all earlier breakfasts when asked." },
      { l: "Sits on the laptop", k: "Support for remote work", r: "Sent 3 messages to a client", i: "{n} joined a video call without an invitation, turned around, and showed eleven people the wrong end. {n} then sent \u201cggggggg;;\u201d to a client. The client replied \u201cagreed.\u201d", p: "Attend video calls facing forward." },
      { l: "Ignores the bed, loves the box", k: "Correct use of equipment", r: "Bed: 0 hours. Box: 611 hours", i: "The company bought {n} a bed. {n} inspected the bed, then moved into the box it came in. The bed is now used by a sock.", p: "Enter the bed. Remain in the bed for ten seconds." },
      { l: "Scratches the sofa", k: "Care of company furniture", r: "Sofa: 1 arm remaining", i: "A scratching post was installed eleven inches from the sofa. {n} now stands on the post to reach a better part of the sofa.", p: "Scratch the post. It is the tall one. It is the one that is not the sofa." },
      { l: "Runs laps at midnight", k: "Workplace safety", r: "Top speed: unsafe for hallway", i: "At 11:52 p.m. {n} left the litter box at full speed, crossed three rooms, and hit a closed door. {n} then washed one shoulder as if this had been the plan.", p: "Walk out of the litter box like everybody else." },
      { l: "Offers belly, then attacks", k: "Clear signals to colleagues", r: "1 signal, 2 meanings", i: "{n} rolled over and presented {their} stomach. The supervisor accepted the invitation. It was not an invitation. First aid was given in the kitchen.", p: "Post visiting hours for the stomach." },
      { l: "Wants the door open, won\u2019t go out", k: "Timely decisions", r: "Average time in doorway: 9 min", i: "{n} asked for the back door to be opened. The door was opened. {n} sat in the doorway for nine minutes while the company heated the neighborhood.", p: "Choose a side of the door." },
      { l: "Hides from every guest", k: "Customer service", r: "Guests served: 0", i: "Four visitors came to the home in one week. All four were told that a cat lives here. None of them believe it.", p: "Be seen by one (1) guest. A tail will be accepted." },
      { l: "Throws up on the rug, never the tile", k: "Good judgment under pressure", r: "Rug: 9. Tile: 0", i: "{n} was standing on tile. {n} felt unwell. {n} then walked fourteen feet to reach the rug.", p: "Stay on the tile. The tile is right there." },
      { l: "Brings \u201cgifts\u201d at night", k: "Responsible purchasing", r: "Delivered 27 socks we already owned", i: "At 2 a.m. {n} carried one sock into the bedroom and announced it as a kill. The sock was already ours.", p: "Stop charging the company for its own socks." }
    ],
    good: [
      { l: "Sits with me on bad days", k: "Staff wellness", r: "Never missed a shift", s: "On the worst days of the year, {n} was already on the couch. Nobody had to call {them} in." },
      { l: "Meets me at the door", k: "Front desk", r: "On duty at every arrival", s: "Every time somebody came home this year, {n} was on duty at the door. It was never in the job description." },
      { l: "Purrs like an engine", k: "Morale", r: "Exceeded target", s: "The purr was heard from the next room, most evenings, and everything in the house got a little quieter around it." },
      { l: "Is extremely good-looking", k: "Public image", r: "2,300 photos on file", s: "There are more photos of {n} on the supervisor\u2019s phone than of any member of the family. No one has asked for that to change." },
      { l: "Sleeps next to me", k: "Night shift", r: "365 nights, 0 sick days", s: "{n} had the whole house to sleep in this year and picked the same spot every night. It was the spot next to {their} supervisor." }
    ],
    witness: [
      ["The houseplant", "I used to have more leaves."],
      ["The vacuum", "We do not speak. I would like to keep it that way."],
      ["The red dot", "{n} will never catch me. Please do not tell {them}."],
      ["The good chair", "I have not been a chair since 2024. I am mostly hair."],
      ["The bird outside", "{n} makes a clicking noise at me through the glass. I have told my family."]
    ],
    ask: "Unlimited treats, backdated to birth, and the good chair.",
    reply: "The employee was given ten minutes to comment. The employee sat on this form for nine of them, then asked to be let out of a room with no door."
  },
  dog: {
    titles: ["Chief Security Officer", "Senior Stick Consultant", "Head of Visitor Relations", "Director of Smells", "Regional Ball Manager"],
    dept: "Canine Resources",
    bad: [
      { l: "Barks at the mail carrier", k: "Accurate threat reports", r: "Threats repelled: 302. Real: 0", i: "The mail carrier came to the door, as on every other day. {n} barked until the mail carrier left. {n} believes these two events are connected.", p: "Let one (1) envelope arrive in peace." },
      { l: "Stares at people who eat", k: "Respect for lunch breaks", r: "Viewing distance: 4 inches", i: "The supervisor ate a sandwich. {n} watched all of it from four inches away. No words were exchanged. The supervisor gave {n} the crust and apologized.", p: "Look at something else for one (1) entire sandwich." },
      { l: "Destroyed a shoe", k: "Care of company property", r: "Left shoes: 0", i: "{n} destroyed one left shoe. The right shoe was not harmed. When asked to explain, {n} brought the right shoe.", p: "Leave all remaining pairs as pairs." },
      { l: "Pulls on the leash", k: "Teamwork on the move", r: "Supervisor walked daily", i: "{n} was told that a walk is something two parties do at one speed. {n} heard the word \u201cwalk\u201d and the rest of the meeting was lost.", p: "Arrive at the park at the same time as the supervisor." },
      { l: "Goes through the trash", k: "Management of records", r: "6 surprise audits", i: "The supervisor left the home for eleven minutes. {n} audited the kitchen trash and filed the findings in the hallway, the den, and a bed.", p: "Request all coffee filters in writing." },
      { l: "Takes over the sofa", k: "Respect for seating policy", r: "Policy lasted 1 evening", i: "Policy states that there are no dogs on the sofa. {n} placed one paw on the sofa and waited. Then two. By 8:30 p.m. the supervisor was on the floor.", p: "Offer the supervisor one (1) cushion." },
      { l: "Loses all reason at squirrels", k: "Case closure rate", r: "Opened: 94. Closed: 0", i: "{n} chased a squirrel up a tree and guarded the tree for twenty minutes. The squirrel had left. {n} has reopened the case every day since.", p: "Close one (1) squirrel case, or hand it to another department." },
      { l: "Takes forever to choose a spot", k: "Timely decisions", r: "19 sites reviewed per visit", i: "In heavy rain, {n} inspected nineteen possible locations while the supervisor held the leash and the umbrella. {n} selected the first location.", p: "Limit the search to three locations when it rains." },
      { l: "Rolls in awful smells", k: "Personal presentation", r: "Clean for 25 minutes", i: "{n} had a bath at 2:00 p.m. At 2:25 p.m. {n} found something in the yard and put it on.", p: "Remain clean until dinner." },
      { l: "Takes the whole bed", k: "Fair use of shared space", r: "Holds 70% of mattress", i: "{n} is the smallest shareholder in the bed and controls seventy percent of it. {n} sleeps sideways. Requests to move were answered with a sigh.", p: "Sleep in the same direction as everybody else." },
      { l: "Follows me to the bathroom", k: "Respect for closed doors", r: "Private visits allowed: 0", i: "The supervisor entered the bathroom alone. {n} lay down outside and breathed under the door until the meeting ended.", p: "Accept that the supervisor will come back out." },
      { l: "Fetches, won\u2019t give it back", k: "Completion of tasks", r: "Balls returned: 0", i: "{n} asked for the ball to be thrown. {n} would not release the ball so that it could be thrown. Talks broke down after six minutes.", p: "Study the second half of fetch." }
    ],
    good: [
      { l: "Is thrilled when I come home", k: "Front desk", r: "Exceeded target at every arrival", s: "{n} greeted the supervisor hundreds of times this year, including after trips to the mailbox, and meant it every time." },
      { l: "Stays with me on bad days", k: "Staff wellness", r: "Never missed a shift", s: "On the worst days of the year, {n} put {their} head on somebody\u2019s knee and left it there. Nobody had to ask." },
      { l: "Gets me out of the house", k: "Outdoor program", r: "Every day, all weather", s: "There were days this year when nobody wanted to go outside. {n} got everybody outside." },
      { l: "Loves every single person", k: "Public relations", r: "New friends: all of them", s: "{n} met a lot of strangers this year. By {their} count, there are none left." },
      { l: "Is extremely good-looking", k: "Public image", r: "2,300 photos on file", s: "There are more photos of {n} on the supervisor\u2019s phone than of any member of the family. No one has asked for that to change." }
    ],
    witness: [
      ["The mail carrier", "I have a job too."],
      ["The tennis ball", "I am wet. I am always wet."],
      ["The squirrel", "Great energy. No follow-through."],
      ["The left shoe", "No statement could be taken."],
      ["The vet", "Very brave until the parking lot."]
    ],
    ask: "One of whatever that is. Also the thing you are eating now.",
    reply: "The employee was given ten minutes to comment. The employee wagged for all ten, agreed with every finding, and asked if this was about a walk."
  }
};
const PRONOUNS = {
  he: { They: "He", they: "he", them: "him", their: "his" },
  she: { They: "She", they: "she", them: "her", their: "her" },
  they: { They: "They", they: "they", them: "them", their: "their" }
};
