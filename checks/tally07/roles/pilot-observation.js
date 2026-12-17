// Run via checks/tally07/maths/review.cjs against a trusted local client.
// Read-only observations in a disposable VM. No clicks, network, or storage.
(() => {
  const t = TS()
  TALLY.api = null
  save = tjClose = tjOpen = card = () => {}
  let speech, options
  tSay = (s, buttons = []) => { speech = s; options = buttons }
  Object.assign(t, { seed: 1, room: 'docking', power: false, lit: false })
  tIntro()
  const selected = tSelectLead('j3', true)
  const mission = tMissionHtml()
  console.log('Opening', speech[0], selected, briefQuestion(),
    mission.match(/<li>[^<]*shuttle[^<]*/i)?.[0])
  function snapshot(label) {
    const J = TJ()
    const offered = tCallChoices().includes('report07')
    tReport07()
    console.log(label, JSON.stringify({
      reportOnCall: offered,
      directMenu: options.map(b => b[0]),
      pilotCalled: !!J.done.j2, flightRead: !!J.done.j3,
      pilotHeard: tPilotHeard(), report: J.report07 || null,
      pilotNote: caseClues().find(c => c[0] === 'j2')?.[2] || null,
      tinInBag: tHas('cocoa')
    }))
  }
  tBook()
  tFile07('pilot', '')
  snapshot('Dim book + attempted direct report')
  t.lit = true
  tBook()
  snapshot('Lit book')
  t.room = 'observatory'
  tGive('cocoa')
  tGiveTo('cocoa', 'chief', s => { speech = s })
  console.log('Give via Bag', t.chief, speech)
  snapshot('After Bag')
  const gift = tNokGifts().find(b => /cocoa/i.test(b[0]))
  if (gift) {
    gift[1]()
    console.log('Give via dialogue', speech)
    snapshot('After dialogue')
    tReport07()
    options.find(b => /pilot/i.test(b[0]))?.[1]()
    t.jobs = JSON.parse(JSON.stringify(t.jobs))
    snapshot('After report and JSON round trip')
  } else console.log('No cocoa option')
})()
