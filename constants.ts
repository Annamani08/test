import type { ToolCategory } from './types';

export const tools: ToolCategory[] = [
  {
    category: 'Foundational Tools',
    items: [
      {
        name: 'Python',
        description: 'Core language used in AI/ML development.',
        link: 'https://docs.python.org/3/',
        architecture: 'Python is the primary programming environment in most AI workflows. It acts as the foundation for libraries and frameworks.'
      },
      {
        name: 'Jupyter Notebook',
        description: 'Interactive development and experimentation environment.',
        link: 'https://jupyter-notebook.readthedocs.io/',
        architecture: 'Frontend (notebook interface) <-> Backend Kernel (IPython) <-> Python Libraries'
      }
    ]
  },
  {
    category: 'Machine Learning & Deep Learning',
    items: [
      {
        name: 'Scikit-learn',
        description: 'Essential ML library with tools for classification, regression, etc.',
        link: 'https://scikit-learn.org/stable/user_guide.html',
        architecture: 'Data Input -> Preprocessing -> Model Training -> Evaluation -> Prediction'
      },
      {
        name: 'TensorFlow',
        description: 'Deep learning framework by Google.',
        link: 'https://www.tensorflow.org/learn',
        architecture: 'Tensor Data -> Computational Graph -> Training/Inference -> Export/Serving'
      },
      {
        name: 'PyTorch',
        description: 'Flexible deep learning framework from Meta.',
        link: 'https://pytorch.org/tutorials/',
        architecture: 'Tensors -> Autograd Engine -> Modules -> Optimizer -> Loss -> Backpropagation'
      }
    ]
  },
  {
    category: 'Natural Language Processing (NLP)',
    items: [
      {
        name: 'spaCy',
        description: 'Fast NLP processing with support for pipelines.',
        link: 'https://spacy.io/usage',
        architecture: 'Text Input -> Tokenizer -> NLP Pipeline (NER, POS, Parser) -> Output'
      },
      {
        name: 'NLTK',
        description: 'Toolkit for working with human language data.',
        link: 'https://www.nltk.org/',
        architecture: 'Corpus + Preprocessing -> Tokenize/Tag -> NLP Tasks'
      }
    ]
  },
  {
    category: 'Computer Vision',
    items: [
      {
        name: 'OpenCV',
        description: 'Real-time computer vision and image processing.',
        link: 'https://docs.opencv.org/',
        architecture: 'Image/Video Input -> Processing Filters -> Feature Extraction -> Object Detection'
      }
    ]
  },
  {
    category: 'Agentic AI Tools',
    items: [
      {
        name: 'AutoGPT',
        description: 'Autonomous GPT agent that breaks goals into tasks.',
        link: 'https://github.com/Torantulino/Auto-GPT',
        architecture: 'User Input -> Planning Module -> Memory Store -> Task Execution -> Output'
      },
      {
        name: 'CrewAI',
        description: 'Framework to coordinate multiple AI agents.',
        link: 'https://docs.crewai.com/',
        architecture: 'Manager Agent -> Role-Specific Agents -> Shared Tools -> Task Completion'
      },
      {
        name: 'LangGraph',
        description: 'State-machine framework for AI agents.',
        link: 'https://docs.langgraph.xyz/',
        architecture: 'Graph Nodes (Agents + Tools) <-> Directed State Transitions'
      }
    ]
  },
  {
    category: 'API & SDKs',
    items: [
      {
        name: 'Python SDK',
        description: 'Programmatically access the AI Tools Directory via a simple Python client. Ideal for integrating tool information into your own projects.',
        link: 'https://github.com/example/ai-tools-sdk',
        architecture: `import ai_tools_directory as aitd

# Initialize client
client = aitd.Client()

# Get all tools from the NLP category
nlp_tools = client.get_tools(
    category="Natural Language Processing (NLP)"
)

for tool in nlp_tools:
    print(f"- {tool.name}")
    print(f"  Link: {tool.link}")`
      }
    ]
  },
  {
    category: 'Cloud & Deployment',
    items: [
      {
        name: 'Hugging Face Spaces',
        description: 'Free hosting for AI demos and apps.',
        link: 'https://huggingface.co/docs/hub/spaces',
        architecture: 'User Interface (Gradio/Streamlit) -> Hugging Face Host -> Model API + Inference'
      },
      {
        name: 'Vercel',
        description: 'Instant deployment for frontend apps and APIs.',
        link: 'https://vercel.com/docs',
        architecture: 'Frontend (React/Next.js) -> Vercel Edge Network -> Serverless Functions'
      },
      {
        name: 'Streamlit Cloud',
        description: 'Python-based app hosting and sharing.',
        link: 'https://docs.streamlit.io/',
        architecture: 'Python Script -> Streamlit App -> Hosted Interface (via Streamlit Cloud)'
      }
    ]
  },
  {
    category: 'Learning Roadmap',
    items: [
      {
        name: 'AI Learning Roadmap',
        description: 'Step-by-step journey from beginner to advanced AI.',
        link: 'https://www.learnprompting.org/',
        architecture: 'Foundation (Math, Python) -> ML (Scikit/TensorFlow) -> NLP/CV -> Agents/Deployment'
      }
    ]
  }
];