const profile = {
  name: 'Hikmat Yar',
  title: 'Senior GIS Engineer & Digital Twin Specialist',
  subtitle: 'GIS • WebGIS • BIM-to-GIS • IoT • Smart City • 3D City Modelling',
  company: 'Smart TechOne | Capital Smart City | HRL Company',
  location: 'Islamabad, Pakistan',
  email: 'hikmatyar428@gmail.com',
  phone: '+92 317-1315669',
  github: 'github.com/RayyanHikmat',
};

const metrics = [
  { value: '8+', label: 'Years GIS Experience' },
  { value: '40%', label: 'Urban portal load-time optimization' },
  { value: 'BIM + GIS + IoT', label: 'Digital twin delivery stack' },
  { value: 'Punjab-wide', label: 'Public-sector GIS systems' },
];

const commandStack = [
  {
    step: '01',
    title: 'Capture',
    items: ['UAV / drone mapping', 'GPS field surveys', 'CAD / BIM inputs', 'Satellite imagery'],
  },
  {
    step: '02',
    title: 'Process',
    items: ['Georeferencing', 'Spatial ETL', 'Point cloud / mesh', 'PostGIS modelling'],
  },
  {
    step: '03',
    title: 'Serve',
    items: ['GeoServer', 'ArcGIS Server', 'REST APIs', 'WMS / WFS / GeoJSON'],
  },
  {
    step: '04',
    title: 'Visualize',
    items: ['3D digital twin', 'WebGIS dashboards', 'IoT command views', 'Decision maps'],
  },
];

const projects = [
  {
    title: 'Capital Smart City Digital Twin',
    type: 'Digital Twin / Smart City / BIM-GIS-IoT',
    image: '/projects/digital-twin-urban-model.png',
    summary:
      'A 3D urban digital twin concept integrating BIM, GIS, drone mapping and real-time IoT layers for infrastructure monitoring, planning scenarios and executive-level visualization.',
    scope: ['3D city modelling', 'BIM-to-GIS integration', 'Drone-derived assets', 'Real-time infrastructure layers'],
    stack: ['ArcGIS', 'BIM / IFC', 'IoT APIs', 'Point clouds', '3D Mesh'],
    outcome: 'Transforms urban infrastructure into a living spatial model for monitoring, analysis and planning.',
  },
  {
    title: 'Smart Street Lighting GIS Command Center',
    type: 'IoT GIS / Asset Management / Operations Dashboard',
    image: '/projects/smart-lighting-platform.png',
    summary:
      'A smart city operations interface for street-lighting networks with device overview, alarms, maintenance workflows, work orders, reporting and satellite-based asset visualization.',
    scope: ['Device overview', 'Alarm monitoring', 'Work-order routing', 'Maintenance dashboards'],
    stack: ['GIS Dashboard', 'IoT layers', 'Asset registry', 'Operational reporting'],
    outcome: 'Improves visibility of field assets and supports faster operational decision-making.',
  },
  {
    title: 'IoT Asset Mapping & Field Network View',
    type: 'Google My Maps / Field GIS / Utility Network',
    image: '/projects/smart-city-iot-map.png',
    summary:
      'A field-level GIS map showing dense smart-city assets, mapped devices, service points and network routes across a large urban development environment.',
    scope: ['Asset point mapping', 'Field verification', 'Network visualization', 'Zone-based monitoring'],
    stack: ['KML / KMZ', 'GPS data', 'Google Earth', 'Field survey layers'],
    outcome: 'Creates an accessible operating map for teams that need quick field context and asset visibility.',
  },
  {
    title: 'WebGIS Property Portfolio Analytics',
    type: 'Mapbox / Real Estate GIS / Interactive Popups',
    image: '/projects/mapbox-portfolio-map.png',
    summary:
      'An interactive portfolio map for real estate and property assets with marker clustering, popups, location attributes, property metadata and map-driven exploration.',
    scope: ['Portfolio pins', 'Attribute popups', 'Interactive exploration', 'Property metadata'],
    stack: ['Mapbox', 'OpenStreetMap', 'JavaScript', 'GeoJSON'],
    outcome: 'Turns property datasets into a visual portfolio that can be filtered, explored and presented to stakeholders.',
  },
  {
    title: 'Golf Course Geofencing & Spatial Analytics',
    type: 'ArcGIS / Geofencing / Spatial Measurement',
    image: '/projects/golf-geofencing-map.png',
    summary:
      'A GIS-based geofencing and golf-course mapping workflow using satellite imagery, GPS tracks, buffers, hazard zones, points and distance analysis.',
    scope: ['Virtual zone boundaries', 'Hazard mapping', 'GPS point validation', 'Buffer and distance analysis'],
    stack: ['ArcMap', 'Google Earth', 'GPS', 'KML / Shapefile'],
    outcome: 'Supports course management through spatial measurement, monitoring and clear geofenced zones.',
  },
  {
    title: 'CAD Layout to GIS & Google Earth Workflow',
    type: 'CAD-to-GIS / KML / Georeferenced Master Planning',
    image: '/projects/google-earth-masterplan.png',
    summary:
      'A CAD-to-GIS conversion workflow that transforms engineering layouts into georeferenced, GIS-ready spatial layers for roads, plots, utilities and master plans.',
    scope: ['DWG interpretation', 'Plot boundary extraction', 'Georeferencing', 'Google Earth publishing'],
    stack: ['AutoCAD', 'ArcGIS', 'KML / KMZ', 'Raster-to-vector'],
    outcome: 'Bridges traditional CAD design with modern GIS visualization and spatial decision-making.',
  },
];

const enterpriseWork = [
  {
    title: 'Punjab UIPT Computerization',
    text:
      'Province-wide GIS-based computerization of Urban Immovable Property Tax with field survey coordination, monitoring dashboards and spatial data QA.',
  },
  {
    title: 'Pakistan Railways Asset GIS',
    text:
      'GIS-based computerized asset management system for nationwide railways land holdings and spatial asset visibility.',
  },
  {
    title: 'Industrial Estates Geo-Tagging',
    text:
      'Spatial asset inventory and geo-tagging of industrial estates across Punjab for economic planning and data-backed policy support.',
  },
];

const skillGroups = [
  {
    title: 'Digital Twin & 3D GIS',
    skills: ['BIM-to-GIS workflows', 'ArcGIS Urban', '3D city models', 'CityGML', 'Point clouds', 'LiDAR'],
  },
  {
    title: 'Enterprise GIS',
    skills: ['ArcGIS Pro', 'ArcGIS Server', 'QGIS', 'GeoServer', 'Spatial ETL', 'Map tiling & caching'],
  },
  {
    title: 'WebGIS Development',
    skills: ['React', 'Node.js', 'Leaflet', 'OpenLayers', 'Mapbox', 'Laravel REST APIs'],
  },
  {
    title: 'Spatial Databases',
    skills: ['PostgreSQL', 'PostGIS', 'Oracle', 'GeoJSON', 'KML', 'WMS / WFS'],
  },
  {
    title: 'Smart City Operations',
    skills: ['IoT integration', 'Urban sensing', 'Asset management', 'Dashboards', 'Predictive maintenance'],
  },
  {
    title: 'Professional Methods',
    skills: ['Agile / Scrum', 'SOA architecture', 'Technical writing', 'Stakeholder communication', 'QA / QC'],
  },
];

const experience = [
  {
    period: 'Apr 2025 — Present',
    role: 'Sr. GIS Developer',
    company: 'Smart TechOne | Capital Smart City, HRL Company',
    bullets: [
      'Leading digital twin development by integrating BIM, GIS, IoT and drone data into real-time 3D urban models.',
      'Architecting GIS dashboards for infrastructure monitoring, predictive maintenance and urban planning scenarios.',
      'Connecting live sensor streams through REST API integrations and automating GIS workflows with Python and ModelBuilder.',
    ],
  },
  {
    period: 'Jan 2023 — Mar 2024',
    role: 'GIS Developer',
    company: 'Smart TechOne | Capital Smart City, HRL Company',
    bullets: [
      'Built custom WebGIS applications using OpenLayers and Leaflet for interactive spatial data exploration.',
      'Developed BIM-to-GIS pipelines using Revit / IFC models and optimized map tiling for large-scale urban map portals.',
    ],
  },
  {
    period: '2017 — 2022',
    role: 'GIS Analyst',
    company: 'The Urban Unit — Government of Punjab',
    bullets: [
      'Supervised GIS operations for the Punjab Excise Department UIPT computerization project.',
      'Coordinated Android / GPS field surveys and built monitoring dashboards for evidence-based planning.',
    ],
  },
  {
    period: '2015 — 2017',
    role: 'Research Associate GIS',
    company: 'The Urban Unit — Government of Punjab',
    bullets: [
      'Delivered raster mosaicking, georeferencing, raster-to-vector conversion and spatial data quality assurance.',
    ],
  },
];

const certifications = [
  'Technologies of the Future: BIM, GIS, IoT, AI for 4th-Gen Cities',
  'ArcGIS Online Dashboard and StoryMaps',
  'Server-Side Web GIS with Leaflet & PostGIS',
  'Introduction to OpenLayers for Web GIS Programming',
  'Build a REST API from Scratch with Laravel',
  'Introduction to PostgreSQL and SQL',
];

function ProjectCard({ project, index }) {
  return (
    <article className="caseCard">
      <div className="caseVisual">
        <img src={project.image} alt={project.title} />
        <span className="caseNumber">0{index + 1}</span>
      </div>
      <div className="caseBody">
        <p className="label">{project.type}</p>
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
        <div className="caseColumns">
          <div>
            <strong>Scope</strong>
            <ul>
              {project.scope.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <strong>Stack</strong>
            <ul>
              {project.stack.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
        <div className="outcomeBox">{project.outcome}</div>
      </div>
    </article>
  );
}

export default function Home() {
  return (
    <main>
      <nav className="navBar">
        <a href="#home" className="brand">
          <span>HY</span>
          <div>
            <strong>Hikmat Yar</strong>
            <small>GIS & Digital Twin Portfolio</small>
          </div>
        </a>
        <div className="navLinks">
          <a href="#work">Work</a>
          <a href="#skills">Skills</a>
          <a href="#experience">Experience</a>
          <a href="#linkedin">LinkedIn</a>
          <a href={`mailto:${profile.email}`} className="navCta">Contact</a>
        </div>
      </nav>

      <section id="home" className="hero section">
        <div className="heroTextBlock">
          <p className="label">{profile.subtitle}</p>
          <h1>Building digital twins, WebGIS systems and smart-city spatial platforms.</h1>
          <p className="lead">
            I am Hikmat Yar, a Senior GIS Engineer and Digital Twin Specialist with 8 years of experience turning BIM, IoT, drone, CAD and spatial datasets into live urban models, decision dashboards and enterprise mapping systems.
          </p>
          <div className="heroActions">
            <a href="#work" className="primaryBtn">View case studies</a>
            <a href="/Hikmat-Yar-CV.docx" className="secondaryBtn" download>Download CV</a>
          </div>
          <div className="metricGrid">
            {metrics.map((metric) => (
              <div key={metric.label}>
                <strong>{metric.value}</strong>
                <span>{metric.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="heroConsole" aria-label="Digital twin delivery stack illustration">
          <div className="consoleTop">
            <span />
            <span />
            <span />
            <strong>Digital Twin Command Stack</strong>
          </div>
          <div className="consoleMap">
            <img src="/projects/smart-lighting-platform.png" alt="Smart city GIS command dashboard" />
          </div>
          <div className="consoleStats">
            <div><b>BIM</b><small>building models</small></div>
            <div><b>GIS</b><small>spatial layers</small></div>
            <div><b>IoT</b><small>live sensors</small></div>
            <div><b>API</b><small>data streams</small></div>
          </div>
        </div>
      </section>

      <section className="section compactSection">
        <div className="sectionIntro splitIntro">
          <div>
            <p className="label">Professional Positioning</p>
            <h2>Portfolio designed for LinkedIn Featured and recruiter review.</h2>
          </div>
          <p>
            The repeated screenshot gallery has been removed. Each project now appears once as a clean case study with scope, stack and outcome, so the portfolio looks stronger when added to LinkedIn, CV, email signatures or proposal profiles.
          </p>
        </div>
      </section>

      <section className="section stackSection">
        <div className="sectionIntro">
          <p className="label">Delivery Workflow</p>
          <h2>From raw spatial data to live decision systems.</h2>
        </div>
        <div className="stackGrid">
          {commandStack.map((stage) => (
            <article className="stackCard" key={stage.title}>
              <span>{stage.step}</span>
              <h3>{stage.title}</h3>
              <ul>
                {stage.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section id="work" className="section workSection">
        <div className="sectionIntro splitIntro">
          <div>
            <p className="label">Selected Case Studies</p>
            <h2>Clean project groups with no repeated screenshots.</h2>
          </div>
          <p>
            The portfolio now presents six distinct capabilities: digital twin, smart lighting operations, IoT asset mapping, property WebGIS, geofencing analytics and CAD-to-GIS conversion.
          </p>
        </div>
        <div className="caseGrid">
          {projects.map((project, index) => (
            <ProjectCard project={project} index={index} key={project.title} />
          ))}
        </div>
      </section>

      <section className="section enterpriseSection">
        <div className="sectionIntro">
          <p className="label">Enterprise GIS Programs</p>
          <h2>Public-sector and large-scale GIS delivery.</h2>
        </div>
        <div className="enterpriseGrid">
          {enterpriseWork.map((item) => (
            <article key={item.title} className="enterpriseCard">
              <span>Enterprise Project</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="skills" className="section skillsSection">
        <div className="sectionIntro splitIntro">
          <div>
            <p className="label">Technical Capability Matrix</p>
            <h2>Skills aligned with GIS, WebGIS, smart city and digital twin roles.</h2>
          </div>
          <p>
            Built from the CV skill set: BIM-to-GIS, ArcGIS, QGIS, GeoServer, Mapbox, Leaflet, OpenLayers, PostGIS, React, Node.js, Laravel, REST APIs, cloud GIS, OGC services and spatial ETL.
          </p>
        </div>
        <div className="skillsGrid">
          {skillGroups.map((group) => (
            <article className="skillCard" key={group.title}>
              <h3>{group.title}</h3>
              <div className="pillWrap">
                {group.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="experience" className="section experienceSection">
        <div className="sectionIntro">
          <p className="label">Experience</p>
          <h2>Professional timeline.</h2>
        </div>
        <div className="timeline">
          {experience.map((job) => (
            <article key={`${job.role}-${job.period}`}>
              <div className="timelineMeta">
                <span>{job.period}</span>
              </div>
              <div className="timelineContent">
                <h3>{job.role}</h3>
                <p className="company">{job.company}</p>
                <ul>
                  {job.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section educationSection">
        <div className="educationPanel">
          <div>
            <p className="label">Education & Training</p>
            <h2>BSc GIS with continuous WebGIS and smart-city training.</h2>
            <p>
              Bachelor of Science in GIS from University of the Punjab, Lahore. Training includes ArcGIS Online dashboards, StoryMaps, server-side WebGIS, Leaflet, PostGIS, OpenLayers, PostgreSQL / SQL, Laravel REST APIs and future-city BIM-GIS-IoT concepts.
            </p>
          </div>
          <div className="certList">
            {certifications.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>
      </section>

      <section id="linkedin" className="section linkedinSection">
        <div className="linkedinCard">
          <div>
            <p className="label">LinkedIn Featured Ready</p>
            <h2>Add this portfolio to your LinkedIn profile.</h2>
            <p>
              After deployment, paste the live website URL into LinkedIn → Profile → Featured → Add link. Use the title below so recruiters immediately understand your specialization.
            </p>
          </div>
          <div className="linkedinPreview">
            <span>Recommended LinkedIn Featured Title</span>
            <h3>Hikmat Yar — GIS, WebGIS & Digital Twin Portfolio</h3>
            <p>
              Senior GIS Engineer portfolio covering BIM-to-GIS workflows, smart city IoT dashboards, 3D urban models, drone mapping, PostGIS, Mapbox, Leaflet, OpenLayers and enterprise GIS systems.
            </p>
          </div>
        </div>
      </section>

      <section id="contact" className="section contactSection">
        <div>
          <p className="label">Contact</p>
          <h2>Let’s build spatial systems that decision-makers can use.</h2>
          <p>
            Available for Digital Twin implementation, WebGIS platforms, GIS dashboards, smart city asset mapping, CAD-to-GIS conversion, spatial databases and infrastructure visualization.
          </p>
        </div>
        <div className="contactCard">
          <h3>{profile.name}</h3>
          <span>{profile.title}</span>
          <span>{profile.company}</span>
          <span>{profile.location}</span>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <a href={`tel:${profile.phone.replaceAll(' ', '')}`}>{profile.phone}</a>
          <a href={`https://${profile.github}`} target="_blank" rel="noreferrer">{profile.github}</a>
          <a href="/Hikmat-Yar-CV.docx" download>Download CV</a>
        </div>
      </section>

      <footer>
        <span>© {new Date().getFullYear()} Hikmat Yar. GIS, WebGIS & Digital Twin Portfolio.</span>
        <a href="#home">Back to top</a>
      </footer>
    </main>
  );
}
