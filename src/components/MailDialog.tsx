import { useEffect, useRef, useState } from "react";
import { EMAIL } from "../data/profile";

const subject = encodeURIComponent("Project enquiry");
const COPY = "Copy email address";

/** Every email link opens this menu, so it also works without an installed email app. */
export default function MailDialog() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [copyLabel, setCopyLabel] = useState(COPY);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      const link = (e.target as Element).closest('a[href^="mailto:"]');
      if (!link || dialog.current!.contains(link)) return;
      e.preventDefault();
      setCopyLabel(COPY);
      dialog.current!.showModal();
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopyLabel("Copied");
    } catch {
      setCopyLabel("Select the address above to copy it");
    }
  }

  const close = () => dialog.current?.close();

  return (
    <dialog className="mail" ref={dialog} aria-labelledby="mail-title" onClick={(e) => e.target === dialog.current && close()}>
      <h3 id="mail-title">Send me an email</h3>
      <p>{EMAIL}</p>
      <a href={`https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}&su=${subject}`} target="_blank" rel="noopener">Open in Gmail</a>
      <a href={`https://outlook.live.com/mail/0/deeplink/compose?to=${EMAIL}&subject=${subject}`} target="_blank" rel="noopener">Open in Outlook</a>
      <a href={`mailto:${EMAIL}?subject=${subject}`}>Use my email app</a>
      <button type="button" onClick={copy}>{copyLabel}</button>
      <button type="button" className="close" onClick={close}>Close</button>
    </dialog>
  );
}
