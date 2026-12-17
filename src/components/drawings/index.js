import RagLoop from './RagLoop'
import ThroughputJump from './ThroughputJump'
import HashChain from './HashChain'
import AgentLoop from './AgentLoop'
import NdcgBars from './NdcgBars'
import PatientGraph from './PatientGraph'

// Keys match the `drawing` field in src/data/content.js
const drawings = {
  rag: RagLoop,
  throughput: ThroughputJump,
  hashchain: HashChain,
  agents: AgentLoop,
  ndcg: NdcgBars,
  graph: PatientGraph,
}

export default drawings
