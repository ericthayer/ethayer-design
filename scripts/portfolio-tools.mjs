// The catalog URL is supplied by Hugo. Tool input never selects a network resource.
export function portfolioTools(load) {
  function tool(name, description, properties, required, select) {
    return {
      name, description,
      inputSchema: { type: 'object', properties, required, additionalProperties: false },
      annotations: { readOnlyHint: true },
      async execute(input = {}, { signal } = {}) {
        if (!input || typeof input !== 'object' || Array.isArray(input) ||
            Object.keys(input).some(key => !Object.hasOwn(properties, key)) ||
            required.some(key => !Object.hasOwn(input, key))) {
          throw new TypeError('Invalid arguments for ' + name);
        }
        for (const [key, value] of Object.entries(input)) {
          if (typeof value !== 'string' || !value.trim() || value.length > properties[key].maxLength) {
            throw new TypeError('Invalid ' + key);
          }
        }
        signal?.throwIfAborted();
        const data = await load(signal);
        signal?.throwIfAborted();
        return select(data, input);
      },
    };
  }

  return [
    tool('get_profile', 'Read Eric Thayer’s professional summary, location, skills and résumé link.',
      {}, [], data => data.profile),
    tool('get_experience', 'Read Eric Thayer’s employment history, accomplishments and education.',
      {}, [], data => data.experience),
    tool('get_contact_info', 'Read Eric Thayer’s public email and professional links. Sends nothing.',
      {}, [], data => data.contact),
    tool('search_projects', 'List portfolio projects or search by technology, industry, role or topic. Use a returned slug with get_case_study.',
      { query: { type: 'string', minLength: 1, maxLength: 120, description: 'Keywords, e.g. React or banking. Omit to list all.' } },
      [], ({ projects }, { query = '' }) => {
        const terms = query ? query.toLowerCase().trim().split(/\s+/) : [];
        const results = projects.filter(project => {
          const text = [project.title, project.slug, project.tagline, project.summary, project.role,
            ...project.stack, ...project.topics, ...project.story.map(s => s.body)].join(' ').toLowerCase();
          const words = text.split(/[^a-z0-9]+/);
          return terms.every(term => term.length <= 2 ? words.includes(term) : text.includes(term));
        }).map(({ slug, title, url, tagline, stack, role, when, topics }) =>
          ({ slug, title, url, tagline, stack, role, when, topics }));
        return { projects: results };
      }),
    tool('get_case_study', 'Read one portfolio case study, including narrative, process and lessons where published.',
      { slug: { type: 'string', minLength: 1, maxLength: 100, description: 'Exact slug returned by search_projects.' } },
      ['slug'], ({ projects }, { slug }) => {
        const project = projects.find(item => item.slug === slug);
        if (!project) throw new RangeError('Unknown case study. Use search_projects for valid slugs.');
        return project;
      }),
  ];
}

export async function registerPortfolio(context, url) {
  let catalog;
  async function load(signal) {
    if (!catalog) {
      const response = await fetch(url, { signal, mode: 'same-origin', credentials: 'omit' });
      if (!response.ok) throw new Error('Portfolio data unavailable');
      catalog = await response.json();
    }
    return catalog;
  }
  const controller = new AbortController();
  try {
    for (const tool of portfolioTools(load)) {
      await context.registerTool(tool, { signal: controller.signal });
    }
  } catch (error) {
    controller.abort();
    throw error;
  }
}
