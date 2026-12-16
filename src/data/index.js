import introduction from './introduction.js'
import network from './network.js'
import symmetric from './symmetric.js'
import asymmetric from './asymmetric.js'
import secureChannels from './secureChannels.js'
import authAccess from './authAccess.js'
import frameworks from './frameworks.js'
import pentesting1 from './pentesting1.js'
import pentesting2 from './pentesting2.js'

export const subjects = [
  introduction,
  network,
  symmetric,
  asymmetric,
  secureChannels,
  authAccess,
  frameworks,
  pentesting1,
  pentesting2,
]

// Give every question a stable key ("subjectId:index") and a back-reference to its subject.
export const allQuestions = subjects.flatMap((s) =>
  s.questions.map((q, i) => ({ ...q, key: `${s.id}:${i}`, subjectId: s.id, subjectTitle: s.title })),
)

export const questionsBySubject = Object.fromEntries(
  subjects.map((s) => [s.id, allQuestions.filter((q) => q.subjectId === s.id)]),
)
