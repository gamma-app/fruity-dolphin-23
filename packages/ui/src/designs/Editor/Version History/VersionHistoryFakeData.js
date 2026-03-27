import moment from 'moment'
const momentRandom = require('moment-random')

export const VersionHistoryFakeData = () => {
  let revisions = []
  const numberOfRevisions = chance.integer({ min: 10, max: 250 })

  for (let i = 0; i < numberOfRevisions; i++) {
    let dateGroup
    let when = moment(momentRandom(new Date(), moment().subtract(7, 'day')))
    if (moment(when).isSame(moment(), 'day')) {
      dateGroup = 'Today'
    } else if (moment(when).isSame(moment(), 'week')) {
      dateGroup = 'This Week'
    } else {
      dateGroup = 'Older Versions'
    }

    revisions.push({
      who: chance.name({
        nationality: 'en',
      }),
      when: when,
      dateGroup: dateGroup,
    })
  }

  revisions.sort(function (a, b) {
    return new Date(b.when) - new Date(a.when)
  })
  revisions[0].isCurrentRevision = true

  return {
    revisions: revisions,
  }
}
