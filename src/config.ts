export const SITE = {
  name: "Shubham's Notes",
  tagline: 'Building things, breaking things, writing it down.',
  intro: 'Notes on robotics, machine learning and computer vision, and the infrastructure underneath them. Hands-on, and honest about what broke.',
  url: 'https://blog.shublab.com',
  author: 'Shubham Wagh',
  links: [
    { label: 'GitHub', href: 'https://github.com/shubhamwagh' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/shubhamwagh/' },
    { label: 'Scholar', href: 'https://scholar.google.co.uk/citations?user=VDFIu0sAAAAJ' },
  ],
};

// A post belongs to a topic when any of its `categories` is listed here.
export const TOPICS = [
  { slug: 'robotics', name: 'Robotics', blurb: 'Robots outside the lab: perception, control, teleoperation and the hardware that has to survive it.', categories: ['Robotics'] },
  { slug: 'machine-learning', name: 'Machine Learning', blurb: 'Training, evaluating and shipping models, including the parts that never make the paper.', categories: ['Machine Learning', 'ML', 'Robot Learning'] },
  { slug: 'computer-vision', name: 'Computer Vision', blurb: 'Cameras, depth, segmentation and getting pixels to mean something on real machines.', categories: ['Computer Vision', 'Perception'] },
  { slug: 'homelab-devops', name: 'Homelab & DevOps', blurb: 'A bare-metal Kubernetes homelab run like production: GitOps, secrets, monitoring and incidents.', categories: ['Homelab', 'Kubernetes', 'Hands-On Tutorial', 'Homelab Journal', 'Security', 'Networking', 'Monitoring', 'Self-Hosted Apps', 'DevOps', 'MLOps'] },
];

export const SERIES_ICONS: Record<string, 'rack'> = {
  'Homelab From Scratch (Hands-On Build)': 'rack',
  'Inside My Homelab': 'rack',
};

export const SERIES_BLURBS: Record<string, string> = {
  'Homelab From Scratch (Hands-On Build)': 'Three mini PCs to a GitOps-managed k3s cluster, one copy-pasteable episode at a time.',
  'Inside My Homelab': 'How my homelab is built, what broke, and the apps running on it.',
};
