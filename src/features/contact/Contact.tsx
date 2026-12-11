import styles from "./ContactSection.module.css";
import { SECTIONS } from "@/lib/site";
import { ContactInfo } from "./components/ContactInfo";
import { CallToAction } from "./components/CallToAction";

export const ContactMe = () => {
  return (
    <footer id={SECTIONS.contact} className={styles.container}>
      <CallToAction />
      <ContactInfo />
    </footer>
  );
};
