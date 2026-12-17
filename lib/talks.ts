export type Talk = {
  id: string;
  year: number;
  title: {pt: string; en: string};
  event: {pt: string; en: string};
  description: {pt: string; en: string};
  language: 'PT-BR';
  pages: number;
  link?: {kind: 'github' | 'colab'; url: string};
};

// Within each year, entries follow the reverse of the original supplied order.
export const talks: Talk[] = [
  {
    id: 'python-universe', year: 2026, language: 'PT-BR', pages: 11,
    title: {pt: 'O universo Python', en: 'The Python Universe'},
    event: {pt: 'Instituto Federal de Educação, Ciência e Tecnologia do Maranhão', en: 'Federal Institute of Education, Science and Technology of Maranhão'},
    description: {pt: 'Palestra para um grupo de estudos e pesquisa do curso de Física. Mostro como utilizar o Python para potencializar trabalhos, pesquisas, análises e simulações.', en: 'A talk for a physics study and research group on using Python to enhance projects, research, analysis and simulations.'},
    link: {kind: 'colab', url: 'https://colab.research.google.com/drive/1EfZfBpjxnuYLp_IroW5V5YZDqhdtPZGS?usp=sharing'},
  },
  {
    id: 'python-ai-engineering', year: 2026, language: 'PT-BR', pages: 9,
    title: {pt: 'Python para engenharia de IA: do zero ao dashboard', en: 'Python for AI Engineering: From Zero to Dashboard'},
    event: {pt: 'Universidade Federal do Rio Grande do Norte', en: 'Federal University of Rio Grande do Norte'},
    description: {pt: 'Minicurso para a turma da disciplina de Tópicos Avançados em Inteligência Artificial, ensinando a usar pandas e scikit-learn para análise de dados, machine learning e visualização gráfica.', en: 'A short course for the Advanced Topics in Artificial Intelligence class, teaching how to use pandas and scikit-learn for data analysis, machine learning and data visualization.'},
    link: {kind: 'github', url: 'https://github.com/yurisalesc/minicurso-python-para-engenharia-e-ia'},
  },
  {
    id: 'langchain-gemini', year: 2024, language: 'PT-BR', pages: 9,
    title: {pt: 'Análise de textos com LangChain e Gemini', en: 'Text Analysis with LangChain and Gemini'},
    event: {pt: 'Universidade Federal do Rio Grande do Norte', en: 'Federal University of Rio Grande do Norte'},
    description: {pt: 'Palestra privada para alunos de graduação e mestrado de um grupo de estudos em Inteligência Artificial, sobre problemas reais na análise de textos e integração com modelos Gemini.', en: 'A private talk for undergraduate and master’s students in an artificial intelligence study group, covering real-world text analysis challenges and integration with Gemini models.'},
    link: {kind: 'github', url: 'https://github.com/yurisalesc/langchain-gemini-notebooks'},
  },
  {
    id: 'streamlit', year: 2024, language: 'PT-BR', pages: 10,
    title: {pt: 'Criando aplicações web com Streamlit', en: 'Building Web Applications with Streamlit'},
    event: {pt: 'GDG/IO Extended', en: 'GDG/IO Extended'},
    description: {pt: 'Palestra sobre como utilizar a biblioteca Streamlit para potencializar o desenvolvimento de dashboards.', en: 'A talk on using the Streamlit library to accelerate and improve dashboard development.'},
    link: {kind: 'github', url: 'https://github.com/yurisalesc/gdg-books-streamlit'},
  },
  {
    id: 'django-orm', year: 2024, language: 'PT-BR', pages: 26,
    title: {pt: 'Otimizando suas queries no Django ORM', en: 'Optimizing Your Django ORM Queries'},
    event: {pt: 'Grupy RN', en: 'Grupy RN'},
    description: {pt: 'Palestra sobre como implementar técnicas de otimização de queries no Django ORM e como elas podem melhorar o desempenho das aplicações.', en: 'A talk on implementing query optimization techniques in the Django ORM and how they can improve application performance.'},
    link: {kind: 'github', url: 'https://github.com/yurisalesc/optimizing-your-django-orm-queries-talk'},
  },
  {
    id: 'llms-langchain', year: 2024, language: 'PT-BR', pages: 22,
    title: {pt: 'LLMs e LangChain: o que é isso e por que você deveria se importar?', en: 'LLMs and LangChain: What Are They and Why Should You Care?'},
    event: {pt: 'Grupy RN', en: 'Grupy RN'},
    description: {pt: 'Apresentação sobre Large Language Models e como criar agentes de Inteligência Artificial com LangChain em Python.', en: 'An introduction to large language models and building AI agents with LangChain in Python.'},
  },
  {
    id: 'spotify-openai', year: 2023, language: 'PT-BR', pages: 13,
    title: {pt: 'Python, OpenAI, Spotify e Maizena: uma receita rápida para fazer análise de sentimento de músicas', en: 'Python, OpenAI, Spotify and Cornstarch: A Quick Recipe for Song Sentiment Analysis'},
    event: {pt: 'GDG.IO', en: 'GDG.IO'},
    description: {pt: 'Palestra ensinando a usar a API da OpenAI com Python, integrando o Spotify e uma biblioteca para buscar letras de músicas.', en: 'A talk on using the OpenAI API with Python, integrating Spotify and a library for retrieving song lyrics.'},
    link: {kind: 'github', url: 'https://github.com/yurisalesc/spotify-openai'},
  },
];
