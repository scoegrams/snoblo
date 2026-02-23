# Directive: [Action Name]
**Description:** [One sentence summary of what this directive achieves]
**Frequency:** [e.g., On Demand, Daily, Weekly]

## 1. Inputs & Dependencies
* **Required Arguments:** [List variables needed from user, e.g., "Target URL", "Date Range"]
* **Environment Variables:** [List keys required in .env, e.g., `OPENAI_API_KEY`, `GOOGLE_SHEETS_ID`]
* **Execution Scripts:**
    * `execution/[script_name].py` - [Brief description of what the script does]

## 2. Orchestration Logic (The Workflow)
1.  **Preparation:**
    * [Step 1: e.g., Check if output folder exists]
2.  **Execution:**
    * Run: `python execution/[script_name].py --arg [value]`
    * [Note: Describe expected console output or success signal]
3.  **Validation:**
    * Check for existence of `[intermediate_file]` in `.tmp/`
    * Verify data integrity (e.g., file size > 0).
4.  **Delivery:**
    * Upload/Push data to [Cloud Destination: Google Sheets/Slides/Docs].
    * Clear `.tmp/` folder (optional).

## 3. Edge Cases & Recovery (Self-Annealing)
* **Known Error:** [Error Message or Scenario]
    * **Fix:** [Instruction on how to handle it, e.g., "Wait 60s and retry"]
* **Limits:** [e.g., "Max 50 requests per minute"]

## 4. Output
* **Primary Deliverable:** [Link to Google Sheet/Slide or description of final state]