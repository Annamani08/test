import React from 'react';
import { Card, CardContent } from './components/Card';
import { ExternalLinkIcon } from './components/icons';
import { tools } from './constants';
import type { ToolCategory, Tool } from './types';

const ToolCard: React.FC<{ tool: Tool }> = ({ tool }) => (
  <Card key={tool.name} className="flex flex-col h-full">
    <CardContent className="p-6 flex-grow flex flex-col">
      <div className="flex items-start justify-between mb-4">
        <h3 className="text-xl font-bold text-slate-100 pr-4">
          {tool.name}
        </h3>
        <a 
          href={tool.link} 
          target="_blank" 
          rel="noopener noreferrer" 
          aria-label={`Documentation for ${tool.name}`}
          className="text-slate-400 hover:text-cyan-400 transition-colors flex-shrink-0"
        >
          <ExternalLinkIcon className="h-5 w-5" />
        </a>
      </div>
      <p className="text-slate-300 text-sm mb-5 flex-grow">{tool.description}</p>
      <div className="mt-auto">
        <p className="text-xs font-semibold text-cyan-400/80 mb-2 tracking-wider uppercase">Architecture</p>
        <div className="text-xs text-slate-400 font-mono bg-slate-950/70 p-3 rounded-md">
          <pre className="whitespace-pre-wrap leading-relaxed"><code>{tool.architecture}</code></pre>
        </div>
      </div>
    </CardContent>
  </Card>
);

const App: React.FC = () => {
  return (
    <div className="bg-slate-900 text-slate-200 min-h-screen">
      <main className="container mx-auto px-4 py-12 md:px-6 lg:py-20">
        <header className="text-center mb-16 md:mb-20">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-500">
            AI Tools Directory
          </h1>
          <p className="mt-4 text-lg text-slate-400 max-w-3xl mx-auto">
            A curated list of essential tools and frameworks for building with AI, from foundational libraries to cutting-edge agentic systems.
          </p>
        </header>

        <div className="space-y-16">
          {tools.map((section: ToolCategory) => (
            <section key={section.category}>
              <h2 className="text-3xl font-bold mb-8 border-b-2 border-slate-700 pb-3 text-slate-200">
                {section.category}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                {section.items.map((tool: Tool) => (
                  <ToolCard tool={tool} key={tool.name} />
                ))}
              </div>
            </section>
          ))}
        </div>
        <footer className="text-center mt-20 py-8 border-t border-slate-800">
            <p className="text-sm text-slate-500">Built with React, Tailwind CSS, and a passion for AI innovation.</p>
        </footer>
      </main>
    </div>
  );
}

export default App;