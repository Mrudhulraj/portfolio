const TOOL_CATEGORIES = [
  {
    category: 'Languages',
    tools: ['C / C++20', 'Golang (Gin)', 'Python', 'Java', 'Scala', 'TypeScript', 'React', 'CUDA', 'SQL', 'Bash']
  },
  {
    category: 'Systems & Distributed',
    tools: ['Distributed Systems', 'gRPC', 'REST APIs', 'WebRTC', 'WebSocket', 'MQTT', 'Apache Kafka', 'RabbitMQ', 'Debezium CDC', 'PostgreSQL WAL', 'Protobuf', 'Concurrency Control', 'Pprof', 'QEMU']
  },
  {
    category: 'Cloud, DevOps & Infra',
    tools: ['Kubernetes', 'Terraform', 'Ansible', 'AWS', 'Azure', 'M365 Graph', 'Bazel', 'CMake', 'Datadog', 'Prometheus', 'Snowflake', 'CI/CD', 'Git', 'Slurm']
  },
  {
    category: 'AI, ML & LLM Inference',
    tools: ['PyTorch', 'Triton', 'vLLM', 'NVIDIA NeMo', 'Ray Serve', 'ONNX Runtime', 'TensorRT', 'TensorFlow Lite', 'LoRA', 'GRPO', 'RAG', 'MCP Servers', 'GGUF / llama.cpp', 'OpenCV', 'PySpark', 'DuckDB', 'Claude']
  }
];

export default function ToolsGrid() {
  return (
    <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
      {TOOL_CATEGORIES.map((group) => (
        <div
          key={group.category}
          className="rounded-lg border border-white/10 p-4"
          style={{ background: 'rgba(255, 255, 255, 0.02)' }}
        >
          <div
            className="text-primary mb-2.5 text-xs font-medium tracking-wider uppercase"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            {group.category}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {group.tools.map((tool) => (
              <span
                key={tool}
                className="text-secondary rounded border border-white/10 px-2 py-0.5 text-xs"
                style={{
                  background: 'rgba(255, 255, 255, 0.04)',
                  fontFamily: 'var(--font-mono)'
                }}
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
