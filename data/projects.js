const items = [
  {
    year: 'Ongoing (2026)',
    projects: [
      {
        title: 'CPUInfer',
        status: 'Ongoing',
        track: 'both',
        description:
          'Building an LLM inference engine in C++20 targeting ARM CPUs from scratch—featuring GGUF parsing, memory-mapped weights, RoPE, RMSNorm, SwiGLU, custom tokenizer, and per-stage profiling. Currently at a scalar baseline (0.267 tokens/sec) with ongoing kernel optimization work.',
        github: 'https://github.com/RivaanRanawat/cpuinfer/tree/main',
        tags: ['C++20', 'ARM CPU', 'CMake', 'GGUF', 'llama.cpp', 'RoPE', 'RMSNorm', 'SwiGLU', 'Profiling']
      },
      {
        title: 'AI Coding Agent',
        status: 'Ongoing',
        track: 'ai',
        description:
          'Building a Claude Code–style autonomous AI coding agent from scratch in Python with interactive/single-run modes, streaming tool calls, built-in file/grep/glob/shell/web tools, automatic context compression, loop detection, hooks, session checkpoints, MCP (stdio & HTTP/SSE) integration, configurable approval policies, and specialized subagents.',
        github: 'https://github.com/RivaanRanawat/ai-coding-agent',
        tags: ['Python', 'MCP', 'Subagents', 'Tool Calling', 'Streaming', 'Context Compression', 'TUI']
      }
    ]
  },
  {
    year: 'AI & ML Systems',
    projects: [
      {
        title: 'Cortex AI',
        track: 'ai',
        description:
          'Fine-tuned 5+ Llama-3B models using GRPO reinforcement learning and LoRA with MCP servers for anomaly detection across 5 industry domains (boosting accuracy from 74% to 83%). Engineered intent-aware routing with NVIDIA Switchyard across multi-model Triton servers and reduced inference latency strictly below 175 ms using vLLM prefix KV-cache PagedAttention.',
        github: 'https://github.com/teamcortex369/CORTEX_AI',
        tags: ['FastAPI', 'NVIDIA NeMo', 'vLLM', 'MCP', 'RAG', 'Switchyard', 'LoRA', 'GRPO', 'Ray Serve', 'Slurm']
      },
      {
        title: 'LLM Compressor',
        track: 'ai',
        description:
          'Co-developed an LLM compression engine for resource-constrained edge networks (presented at IWPC Workshop 2025). Designed Attention-Head eviction and FFN pruning deployed via ONNX Runtime to achieve 60% model compression and 2× inference speedup with <3% performance degradation.',
        github: 'https://github.com/Mrudhulraj/Profiling-the-Internal-State-of-LLM-Inference/tree/main',
        tags: ['PyTorch', 'ONNX Runtime', 'TensorRT', 'Edge AI', 'Pruning']
      },
      {
        title: 'Flash Attention Kernel',
        track: 'both',
        description:
          'Implemented FlashAttention forward and backward kernels in Triton using tiled matrix multiplication and online softmax. Optimized GPU memory efficiency by 10× through block-wise attention, causal masking, and Triton autotuning.',
        tags: ['Triton', 'PyTorch', 'TensorRT', 'Python', 'GPU']
      },
      {
        title: 'Quick CP',
        track: 'both',
        description:
          'Designed and implemented a custom CUDA kernel to solve the 3D Closest Pair of Points problem for 100K+ coordinates, achieving an 8× speedup over NVIDIA native-GPU and Hadoop MapReduce baselines. Published and presented at ICT4SD 2022.',
        tags: ['C++', 'CUDA', 'MapReduce', 'ICT4SD 2022']
      },
      {
        title: 'Farmbot',
        track: 'ai',
        description:
          'Developed a YOLOv4 plant–weed detection model on a synthetically generated dataset of 2,500 images (0.91 F1-score), deployed via TensorFlow Lite on Raspberry Pi and integrated with Arduino controllers, 3D-printed actuators, and X/Y/Z-axis motion for automated weeding, watering, and crop monitoring.',
        presentation:
          'https://docs.google.com/presentation/d/1qr3SqI8jxGYmkglSU6F1q9dc9I6siM-xmddiXpLDVtU/edit?usp=sharing',
        tags: ['YOLOv4', 'TensorFlow Lite', 'Raspberry Pi', 'Arduino', 'OpenCV', 'MQTT']
      }
    ]
  },
  {
    year: 'Systems & Databases',
    projects: [
      {
        title: 'Peer DB',
        track: 'systems',
        description:
          'Built a Postgres-inspired DBMS in C++ implementing 4 KB paged storage, record and index management, MVCC catalog management, B+ tree indexes (O(log N) lookups, O(log N + K) range scans), and Selection/Projection/BNLJ/INLJ/Grace Hash Join/Aggregation operators—reducing input-page reads by 82% on a 20K+ record workload.',
        github: 'https://github.com/Mrudhulraj/Relational-Database',
        tags: ['C++', 'Query Engine', 'QEMU', 'MVCC', 'B+ Tree', 'Catalog Manager']
      },
      {
        title: 'Redis DB',
        track: 'systems',
        description:
          'Created a multi-concurrency key-value store capable of handling 50+ concurrent users at P99 latency under 2 ms, implementing the RESP32 protocol for client-server communication and TCP serialization.',
        github: 'https://github.com/Mrudhulraj/Redis/tree/main',
        tags: ['C++', 'TCP', 'RESP32', 'Key-Value Store', 'Concurrency']
      },
      {
        title: 'Real-time Payment Service',
        track: 'systems',
        description:
          'Engineered a 5-stage payment-service pipeline using Golang, PostgreSQL WAL, Debezium CDC, Apache Kafka, and Protobuf serialization to asynchronously synchronize events across microservices—handling 1,000+ changes/sec across 3 event types at P95 replication latency <100 ms.',
        tags: ['Golang', 'Kafka', 'Debezium', 'PostgreSQL', 'WAL', 'Protobuf', 'CDC']
      },
      {
        title: 'AI Chat-Room',
        track: 'systems',
        description:
          'Engineered a real-time P2P video conferencing platform using Golang, WebRTC, and WebSocket supporting 100+ concurrent users with sub-200 ms latency, plus rotating logs using OpenCV-based face detection for attendance tracking.',
        github: 'https://github.com/Mrudhulraj/AI-Chat-Room',
        tags: ['Golang', 'WebRTC', 'WebSocket', 'OpenCV']
      }
    ]
  }
];

export default items;
