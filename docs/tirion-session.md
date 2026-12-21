# Tirion session notes

- Tirion CLI 0.5.0.983 installed from the official installer
  (signature verified by the installer).
- Model: free local Ollama models only (no paid API keys).
  - `qwen2.5-coder:0.5b`: session sess_08782481fb42866f completed in
    3m50s, $0.00, but made no tool calls and did not edit files.
  - `qwen2.5-coder:1.5b`: session sess_cc92f2764ed1d8dd cancelled after
    4m37s timeout, no tool calls. This VM is CPU-only, so local models
    are too slow/weak for Tirion's tool loop.
- Raw transcripts: `tirion-session-raw.txt`, `tirion-session-1.5b.txt`.
- Next step: run Tirion with a stronger model (sign in with ChatGPT /
  GitHub Copilot, or a larger local model on a GPU machine) and record
  that session for the demo video. The project code was scaffolded with
  Muse assistance in the meantime (listed in README per hackathon rules).
