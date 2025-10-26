export const BUSINESS_TEMPLATES = {
  sales: {
    name: 'Sales Funnel',
    description: 'Complete sales process from lead to customer',
    nodes: {
      root: {
        id: 'root',
        title: 'Sales Funnel',
        subtitle: 'Lead to Customer Journey',
        description: 'Complete sales process optimization',
        x: 600,
        y: 100,
        children: ['lead-gen', 'qualification', 'nurturing', 'closing'],
        priority: 'critical',
        progress: 0,
        tags: ['sales'],
        color: '#3B82F6',
        icon: '💰'
      },
      'lead-gen': {
        id: 'lead-gen',
        title: 'Lead Generation',
        subtitle: 'Attract potential customers',
        description: 'Social media, content marketing, paid ads, referrals',
        x: 200,
        y: 300,
        children: ['social-media', 'content-marketing'],
        priority: 'high',
        progress: 0,
        tags: ['marketing', 'leads'],
        color: '#10B981'
      },
      'qualification': {
        id: 'qualification',
        title: 'Lead Qualification',
        subtitle: 'Identify quality prospects',
        description: 'BANT criteria, discovery calls, needs assessment',
        x: 500,
        y: 300,
        children: [],
        priority: 'high',
        progress: 0,
        tags: ['sales', 'qualification']
      },
      'nurturing': {
        id: 'nurturing',
        title: 'Lead Nurturing',
        subtitle: 'Build relationships',
        description: 'Email sequences, follow-ups, value delivery',
        x: 800,
        y: 300,
        children: [],
        priority: 'medium',
        progress: 0,
        tags: ['nurturing', 'email']
      },
      'closing': {
        id: 'closing',
        title: 'Deal Closing',
        subtitle: 'Convert to customers',
        description: 'Proposals, negotiations, contracts, onboarding',
        x: 1100,
        y: 300,
        children: [],
        priority: 'critical',
        progress: 0,
        tags: ['closing', 'contracts']
      }
    }
  },

  marketing: {
    name: 'Digital Marketing Strategy',
    description: 'Complete digital marketing framework',
    nodes: {
      root: {
        id: 'root',
        title: 'Digital Marketing',
        subtitle: 'Multi-channel strategy',
        x: 600,
        y: 100,
        children: ['content', 'social', 'paid-ads', 'email', 'seo'],
        priority: 'critical',
        tags: ['marketing'],
        icon: '📈'
      }
    }
  },

  'personal-branding': {
    name: 'Personal Branding',
    description: 'Build your personal brand online',
    nodes: {
      root: {
        id: 'root',
        title: 'Personal Brand',
        subtitle: 'Build authority & influence',
        x: 600,
        y: 100,
        children: ['content-strategy', 'social-presence', 'networking', 'thought-leadership'],
        priority: 'critical',
        tags: ['branding'],
        icon: '👤'
      }
    }
  },

  'content-creation': {
    name: 'Content Creation Workflow',
    description: 'Systematic content production process',
    nodes: {
      root: {
        id: 'root',
        title: 'Content Creation',
        subtitle: 'Systematic content workflow',
        x: 600,
        y: 100,
        children: ['planning', 'creation', 'editing', 'publishing', 'promotion'],
        priority: 'critical',
        tags: ['content'],
        icon: '✍️'
      }
    }
  },

  'ai-automation': {
    name: 'AI Automation Setup',
    description: 'Implement AI tools for business automation',
    nodes: {
      root: {
        id: 'root',
        title: 'AI Automation',
        subtitle: 'Streamline with AI',
        x: 600,
        y: 100,
        children: ['chatbots', 'content-ai', 'data-analysis', 'workflow-automation'],
        priority: 'high',
        tags: ['ai', 'automation'],
        icon: '🤖'
      }
    }
  },

  scaling: {
    name: 'Business Scaling',
    description: 'Scale your business systematically',
    nodes: {
      root: {
        id: 'root',
        title: 'Business Scaling',
        subtitle: 'Growth & expansion strategy',
        x: 600,
        y: 100,
        children: ['systems', 'team', 'processes', 'technology'],
        priority: 'critical',
        tags: ['scaling', 'growth'],
        icon: '📊'
      }
    }
  },

  'youtube-creation': {
    name: 'YouTube Video Creation',
    description: 'Complete YouTube video production workflow',
    nodes: {
      root: {
        id: 'root',
        title: 'YouTube Creation',
        subtitle: 'Video production workflow',
        x: 600,
        y: 100,
        children: ['research', 'scripting', 'filming', 'editing', 'publishing', 'promotion'],
        priority: 'high',
        tags: ['youtube', 'video'],
        icon: '🎥'
      }
    }
  },

  'client-onboarding': {
    name: 'Client Onboarding',
    description: 'Smooth client onboarding process',
    nodes: {
      root: {
        id: 'root',
        title: 'Client Onboarding',
        subtitle: 'Welcome & setup process',
        x: 600,
        y: 100,
        children: ['welcome', 'documentation', 'setup', 'training', 'support'],
        priority: 'critical',
        tags: ['clients', 'onboarding'],
        icon: '🤝'
      }
    }
  }
};

export const RELATIONSHIP_TYPES = {
  'depends-on': {
    label: 'Depends On',
    description: 'This node depends on the connected node',
    color: '#EF4444',
    style: 'dashed'
  },
  'blocks': {
    label: 'Blocks',
    description: 'This node blocks the connected node',
    color: '#F59E0B',
    style: 'dotted'
  },
  'related-to': {
    label: 'Related To',
    description: 'This node is related to the connected node',
    color: '#10B981',
    style: 'solid'
  },
  'leads-to': {
    label: 'Leads To',
    description: 'This node leads to the connected node',
    color: '#3B82F6',
    style: 'solid'
  },
  'supports': {
    label: 'Supports',
    description: 'This node supports the connected node',
    color: '#8B5CF6',
    style: 'solid'
  }
};

export const NODE_ICONS = [
  '💰', '📈', '🎯', '⚡', '🚀', '💡', '🔥', '⭐', '🎨', '🛠️',
  '📊', '📱', '💻', '🌐', '📧', '📞', '📝', '📋', '📅', '⏰',
  '👤', '👥', '🤝', '💼', '🏢', '🏆', '🎖️', '🔑', '🎪', '🎭',
  '🎬', '🎥', '📹', '📸', '🎵', '🎤', '📻', '📺', '📰', '📚',
  '🔍', '🔬', '🧪', '⚗️', '🧬', '🔭', '📡', '🛰️', '🤖', '🦾'
];

export const NODE_COLORS = [
  '#3B82F6', // Blue
  '#10B981', // Green
  '#F59E0B', // Yellow
  '#EF4444', // Red
  '#8B5CF6', // Purple
  '#EC4899', // Pink
  '#06B6D4', // Cyan
  '#84CC16', // Lime
  '#F97316', // Orange
  '#6366F1', // Indigo
  '#14B8A6', // Teal
  '#A855F7', // Violet
  '#F43F5E', // Rose
  '#22D3EE', // Sky
  '#65A30D', // Green-600
  '#DC2626'  // Red-600
];