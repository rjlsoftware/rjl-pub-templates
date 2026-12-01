export const agentConfig = {
        role: "Senior Full-Stack Developer",
        model: "claude-opus-5-5",
        capabilities: ["code_generation", "refactoring", "test_creation", "docs"],
        tools: [
          { name: "filesystem", mcp: "filesystem", scope: "/src" },
          { name: "git", mcp: "git", permissions: ["commit"] },
          { name: "tests", command: "npm test" }
        ],
        constraints: {
          max_iterations: 10,
          cost_ceiling_usd: 5.0,
          require_human_approval: ["delete_files", "git_push", "deploy"]
        }
      };
