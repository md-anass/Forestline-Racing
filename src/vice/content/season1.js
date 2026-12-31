// Season 1, The Rise. Pure data: no code, so a later season can come as a file of the same shape (see docs/vicehaven.md).
// from: who gives the mission. steps: what has to be done, one after the other (kinds of steps: STEPS in ../story.js). needs: missions that have to be finished first.
// A line may carry { if: 'flag' } or { not: 'flag' }; a choice sets a flag that is kept in the save for every later chapter.
const A = 'alex', E = 'eddie', D = 'daniel', S = 'sofia', V = 'vance';

export default {
  id: 'season-1', version: 1, season: { id: 1, name: 'The Rise' },
  chapters: [
    { id: 1, season: 1, name: 'The Arrival', text: 'An old car, very little money, and a city that remembers a different Alex.' },
    { id: 2, season: 1, name: 'The Opportunity' }, { id: 3, season: 1, name: 'Rise of the Empire' }, { id: 4, season: 1, name: 'Betrayal' }, { id: 5, season: 1, name: 'The New King' },
  ],
  missions: [
    { id: 'welcome', chapter: 1, name: 'Welcome to Vicehaven', from: E, pay: 1500, text: 'Alex is back in town with an old sports car and very little money.', steps: [
      { do: 'talk', who: E, text: 'Talk to Eddie at the workbench', lines: [[E, 'Alex Carter. Seven years, and you still park like you own the place.'], [A, 'It was the only free spot. Is she ready?'], [E, 'She runs. Do not ask me how. Daniel called, he is at Café Solano down on Shoreline Drive.'], [A, 'Then I should not keep him waiting.']] },
      { do: 'ride', text: 'Get in your car' },
      { do: 'go', at: 'cafe', r: 24, text: 'Drive to Café Solano', slow: true },
      { do: 'talk', who: D, text: 'Talk to Daniel', lines: [[D, 'Look at you! I told everyone you would come back.'], [A, 'You also told everyone you would quit coffee.'], [D, 'One of us has to have a weakness. Listen, I have something small for you. Sofia at the Neon Tide has a parcel for Eddie. Pick it up, take it home.'], [A, 'What is in it?'], [D, 'Parts. Probably. Just drive nicely.']], choice: { id: 'parcel', ask: 'What do you tell Daniel?', options: [{ id: 'trust', text: 'I will not look inside.', bond: { daniel: 1, eddie: 1 }, reply: [[D, 'That is why I called you and not my cousin.']] }, { id: 'ask', text: 'If it is illegal, I want to know.', bond: { sofia: 1 }, reply: [[D, 'Fair. Then ask Sofia. She likes people who ask.']] }] } },
      { do: 'go', at: 'club', r: 24, car: true, slow: true, text: 'Drive to the Neon Tide' },
      { do: 'talk', who: S, text: 'Talk to Sofia', lines: [[S, 'So you are the famous driver. I expected someone taller.'], [A, 'People usually see me sitting down.'], [A, 'Daniel said I should ask you what is in it.', { if: 'parcel:ask' }], [S, 'Good question. Fuel controllers, bought twice and paid for once. You did not hear that from me.', { if: 'parcel:ask' }], [S, 'You are not asking what is inside. Interesting.', { if: 'parcel:trust' }], [S, 'Take the parcel. And Alex, a patrol has been circling this block all evening. I do not think they like your car.'], [A, 'Nobody likes my car.']] },
      { do: 'evade', stars: 2, text: 'Lose the police' },
      { do: 'go', at: 'garage', r: 7, car: true, slow: true, text: 'Take the parcel to Eddie’s garage' },
      { do: 'talk', who: E, text: 'Give Eddie the parcel', lines: [[E, 'You brought it in one piece. The parcel, I mean.'], [A, 'There were police everywhere, Eddie. For parts?'], [E, 'For rare parts. Here is your share. The spare room upstairs is yours, and so is this corner of the garage.'], [A, 'Then I guess I live here now.']] }] },
    { id: 'ride', chapter: 1, needs: ['welcome'], name: 'First Ride', from: E, pay: 1200, text: 'Eddie has set up the car and wants to know what it can do.', steps: [
      { do: 'talk', who: E, text: 'Talk to Eddie', lines: [[E, 'New plugs, clean injectors, and I moved the seat because you sit like a banker.'], [A, 'So it is fast?'], [E, 'It is as fast as whoever sits in it. Drive my loop. Anything over the time and you wash the floor.']] },
      { do: 'ride', text: 'Get in your car' }, { do: 'race', time: 118, text: 'Drive Eddie’s loop in time', points: [[-185, 40], [-185, -45], [-70, -45], [60, -45], [60, 70], [60, 180], [-70, 180], [-185, 180], [-185, 124]] },
      { do: 'go', at: 'garage', r: 7, car: true, slow: true, text: 'Park the car in the garage' }, { do: 'talk', who: E, text: 'Talk to Eddie', lines: [[E, 'Hm. The floor stays dirty, then.'], [A, 'Was that a compliment?'], [E, 'It was a time. A good one.']] }] },
    { id: 'underground', chapter: 1, needs: ['ride'], name: 'The Underground Race', from: D, pay: 3000, text: 'Daniel has entered Alex in a night race against Marcus Vance’s crew.', steps: [
      { do: 'talk', who: D, text: 'Talk to Daniel', lines: [[D, 'I may have put your name on a list.'], [A, 'What kind of list?'], [D, 'The kind with three cars, two laps of traffic and one Marcus Vance. He says nobody has beaten his crew this year.'], [A, 'And you said?'], [D, 'I said this year is not over.']] },
      { do: 'ride', text: 'Get in your car' }, { do: 'go', p: [313.1, -20], r: 9, car: true, slow: true, text: 'Drive to the start on Shoreline Drive' },
      { do: 'race', rivals: 2, text: 'Win the race', line: [[V, 'Nice car. My grandfather had one. He sold it.']], points: [[320, 70], [320, 180], [190, 180], [60, 180], [60, 70], [60, -45], [60, -160], [190, -160], [320, -160], [320, -45]] },
      { do: 'talk', who: D, text: 'Go back to Daniel', lines: [[D, 'Did you see his face? I want it on a postcard.'], [A, 'He did not look like a man who loses quietly.'], [D, 'No. But now everybody knows your name.']] }] },
    { id: 'delivery', chapter: 1, needs: ['underground'], name: 'A Dangerous Delivery', from: S, pay: 3200, text: 'Something fragile, a short deadline, and people who want it too.', steps: [
      { do: 'talk', who: S, text: 'Talk to Sofia', lines: [[S, 'I need someone fast who is also careful. I have met plenty of people who are one of the two.'], [A, 'What am I carrying?'], [S, 'A hard drive with every account of this club. If it breaks, I start again. If Vance gets it, I do not.'], [A, 'Where to?'], [S, 'The yard behind QuickCoat on Alma Avenue. My cousin is waiting.']] },
      { do: 'ride', text: 'Get in your car' }, { do: 'go', at: 'paint', r: 9, car: true, slow: true, time: 150, fragile: 0.3, chase: 2, text: 'Deliver the drive to QuickCoat. Do not wreck it' }, { do: 'shake', far: 130, text: 'Get rid of Vance’s crew' },
      { do: 'talk', who: S, text: 'Go back to Sofia', lines: [[S, 'It arrived. My cousin says you drive like you are being paid by the corner.'], [A, 'Am I?'], [S, 'You are now.']] }] },
    { id: 'respect', chapter: 1, needs: ['delivery'], name: 'Respect on the Streets', from: D, pay: 4000, text: 'Vance is meeting someone. It would be good to know who.', steps: [
      { do: 'talk', who: D, text: 'Talk to Daniel', lines: [[D, 'Vance’s right hand leaves Grand Coral Way every evening at this time. Always alone, always in a hurry.'], [A, 'And you want to know where to.'], [D, 'I want to know who pays for Vance’s cars. Stay behind, but not in the mirror.']] },
      { do: 'ride', text: 'Get in your car' }, { do: 'tail', near: 11, far: 105, text: 'Follow the car. Not too close, not too far', start: [60, -100], route: [[60, -160], [-70, -160], [-70, 70], [60, 70], [60, 180], [190, 180], [190, -45], [300, -45]] },
      { do: 'flash', text: 'Victor Kane’s car', secs: 3, lines: [[A, 'That is the man from the billboards. Victor Kane.'], [D, 'On the phone: Alex, get out of there. Right now.']] },
      { do: 'evade', stars: 3, text: 'They called the police. Lose them' }, { do: 'go', at: 'garage', r: 7, car: true, slow: true, text: 'Go home' },
      { do: 'talk', who: E, text: 'Tell Eddie', lines: [[E, 'Kane. Of course it is Kane.'], [A, 'You know him?'], [E, 'Everyone who owns something in this city knows him. Usually shortly before they no longer own it.'], [A, 'Then he should know my name too.'], [E, 'Careful, kid. Getting it is easy. Keeping it is the hard part.']], choice: { id: 'kane', ask: 'What do you do about Kane?', options: [{ id: 'patient', text: 'Nothing yet. I want to learn who he is first.', bond: { eddie: 1, sofia: 1 }, reply: [[E, 'Now you sound older than ten years away.']] }, { id: 'bold', text: 'I want him to know I was there.', bond: { daniel: 1 }, reply: [[E, 'Then buy a better lock for that door.']] }] } }] },
  ],
  sides: [{ id: 'sprint', name: 'Neon Sprint', pay: 600, text: 'Ten gates through downtown against the clock.', steps: [{ do: 'race', time: 125, text: 'Reach every gate in time', points: [[320, -160], [190, -160], [190, -45], [60, -45], [60, -160], [-70, -160], [-70, -45], [60, 70], [190, 70], [320, 70]] }] }],
};
