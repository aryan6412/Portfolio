import { Download, Github, Linkedin } from 'lucide-react';
import { contactLinks } from '../Data/portfolioData';

function ContactSection() {
  return (
    <footer id="contact" className="footer-shell py-4 py-lg-5 "style={{width:'100%'}}>
      <div className="container-xxl d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-4">
        <div>
          <p className="eyebrow mb-2">Contact</p>
          <h2 className="h2 text-white mb-0">Let&apos;s build something impactful.</h2>
        </div>

        <div className="d-flex flex-wrap gap-3">
          <a
            href={contactLinks.github}
            target="_blank"
            rel="noreferrer"
            className="btn btn-outline-light contact-btn d-inline-flex align-items-center gap-2"
          >
            <Github size={16} />
            GitHub
          </a>
          <a
            href={contactLinks.linkedin}
            target="_blank"
            rel="noreferrer"
            className="btn btn-outline-light contact-btn d-inline-flex align-items-center gap-2"
          >
            <Linkedin size={16} />
            LinkedIn
          </a>
          <a
            href={contactLinks.resume}
            className="btn btn-info hero-btn-primary d-inline-flex align-items-center gap-2"
          >
            <Download size={16} />
            Download Resume
          </a>
        </div>
      </div>
    </footer>
  );
}

export default ContactSection;
