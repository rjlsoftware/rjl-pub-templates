// custom-api-server.js
      import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
      import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
      import { z } from 'zod';

      const server = new McpServer({ name: 'custom-api', version: '1.0.0' });

      server.tool(
        'query_users',
        'Query users from our internal API',
        { filter: z.string(), limit: z.number().default(20) },
        async ({ filter, limit }) => {
          const res = await fetch(`https://internal/api/users?filter=${filter}&limit=${limit}`);
          const data = await res.json();
          return { content: [{ type: 'text', text: JSON.stringify(data) }] };
        }
      );

      await server.connect(new StdioServerTransport());
