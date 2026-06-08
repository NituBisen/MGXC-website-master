import React from "react";

const PrivacyPolicy = () => {
  return (
    <section id="privacy" style={styles.page}>
      <div style={styles.container}>
        <h1 style={styles.title}>Privacy Policy – MGXVerse Project</h1>

        <p style={styles.text}>
          This Privacy Policy describes how MGXVerse collects, uses, and manages
          information within the framework of participation in the MGXVerse
          blockchain ecosystem, including its digital platforms, applications,
          smart contracts, tokens (if applicable), metaverse environments, AI
          integrations, and other associated services. By accessing or
          participating in the Project, you acknowledge and agree to the terms
          of this Privacy Policy.
        </p>

        <h2 style={styles.heading}>1. Information Collection</h2>
        <p style={styles.text}>
          MGXVerse may collect limited personal or technical information where
          necessary to operate the Project, meet legal obligations, enhance
          functionality, or ensure security. Such information may include, but
          is not limited to, wallet addresses, transaction data, device
          information, IP addresses, browser type, usage data, and communications
          voluntarily submitted by users.
        </p>

        <p style={styles.text}>
          MGXVerse does not intentionally seek sensitive personal information,
          except where required by law or explicitly provided by a user.
        </p>

        <h2 style={styles.heading}>2. Blockchain Transparency</h2>
        <p style={styles.text}>
          Blockchain transactions are public, decentralized, and irreversible.
          MGXVerse does not control blockchain data and is not responsible for
          the processing, display, or management of such data by third-party
          blockchain explorers, protocols, or networks.
        </p>

        <p style={styles.text}>
          Users acknowledge that wallet addresses and transaction histories may
          be permanently visible on public blockchain networks.
        </p>

        <h2 style={styles.heading}>3. Use of Information</h2>
        <p style={styles.text}>
          Information collected may be used to operate and sustain the Project,
          enhance security, prevent fraud, comply with regulatory requirements,
          communicate Project updates, improve user experience, and analyze
          system performance.
        </p>

        <p style={styles.text}>
          MGXVerse does not sell, rent, or trade personal data to third parties
          for marketing purposes.
        </p>

        <h2 style={styles.heading}>4. Data Disclosure</h2>
        <p style={styles.text}>
          MGXVerse may disclose information to reputable service providers,
          infrastructure partners, or legal authorities where necessary to
          operate the Project, enforce compliance, respond to legal requests,
          or protect the rights, safety, and security of the Project and its
          participants.
        </p>

        <p style={styles.text}>
          Any such disclosure is limited to what is reasonably required.
        </p>

        <h2 style={styles.heading}>5. Data Security</h2>
        <p style={styles.text}>
          Reasonable administrative, technical, and organizational safeguards
          are implemented to protect collected information from unauthorized
          access, loss, misuse, or disclosure.
        </p>

        <p style={styles.text}>
          However, due to the inherent nature of blockchain technology and
          digital systems, MGXVerse cannot guarantee absolute security and
          disclaims liability for breaches beyond reasonable control.
        </p>

        <h2 style={styles.heading}>6. Minors</h2>
        <p style={styles.text}>
          MGXVerse does not knowingly collect information from individuals under
          the age of eighteen (18). Participation by minors is strictly
          prohibited.
        </p>

        <h2 style={styles.heading}>7. User Rights</h2>
        <p style={styles.text}>
          Subject to applicable laws, users may have limited rights to access,
          correct, or request deletion of personal information. However, data
          recorded on blockchain networks is immutable and cannot be altered or
          removed.
        </p>

        <p style={styles.text}>
          Requests may be submitted through the Project’s official contact
          channels and are subject to legal and technical limitations.
        </p>

        <h2 style={styles.heading}>8. Third-Party Services</h2>
        <p style={styles.text}>
          The Project may reference or integrate third-party websites,
          protocols, or services. MGXVerse is not responsible for the privacy
          practices or data handling of such third parties, and users interact
          with them at their own risk.
        </p>

        <h2 style={styles.heading}>9. Policy Updates</h2>
        <p style={styles.text}>
          MGXVerse reserves the right to modify this Privacy Policy at any time
          to reflect changes in the Project, regulatory requirements, or
          operational needs. Continued participation constitutes acceptance of
          the updated policy.
        </p>

        <h2 style={styles.heading}>10. Governing Law</h2>
        <p style={styles.text}>
          This Privacy Policy shall be governed by and interpreted in accordance
          with the applicable laws of the relevant jurisdiction.
        </p>

        <h2 style={styles.heading}>11. Contact</h2>
        <p style={styles.text}>
          For privacy-related questions or requests, please contact the Project
          through its official communication channels.
        </p>
      </div>
    </section>
  );
};

const styles = {
  page: {
    backgroundColor: "#000",
    minHeight: "100vh",
    padding: "80px 20px",
  },
  container: {
    maxWidth: "900px",
    margin: "0 auto",
  },
  title: {
    color: "#d4af37",
    fontSize: "2.5rem",
    marginBottom: "30px",
  },
  heading: {
    color: "#d4af37",
    fontSize: "1.4rem",
    marginBottom: "10px",
  },
  text: {
    color: "#d1d1d1",
    lineHeight: "1.7",
    marginBottom: "14px",
    fontSize: "1rem",
  },
};

export default PrivacyPolicy;
