export type MathlibDeclaration = {
  symbol: string
  path: string
  line: number
  url: string
  code: string
  attribution: string
  role: string
}

export type ProofComparison = {
  id: string
  name: string
  statement: string
  scope: string
  proofA: string
  proofB: string
  formalSketch: string
  formalProofVerified?: boolean
  formalProofScope?: string
  mathcompRoute?: {
    theoremName: string
    informalProof: string
    formalProof: string
    formalProofVerified: boolean
    formalProofScope?: string
    sourceLinks: { label: string; url: string }[]
  }
  mathlibMain: string
  mathlibProofSteps: string[]
  mathlibCore: MathlibDeclaration[]
  mathlibSupporting: MathlibDeclaration[]
  evidenceStatus: string
  evidence: string
  evidenceBullets?: string[]
  evidenceLinks: { label: string; url: string }[]
  historicalId: number | null
}

export type ProofComparisons = { version: number; revision: string; records: ProofComparison[] }
