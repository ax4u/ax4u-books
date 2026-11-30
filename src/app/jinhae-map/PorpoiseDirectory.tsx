"use client";

import { useMemo, useState, type KeyboardEvent } from "react";
import styles from "./porpoise-map.module.css";
import {
  DIRECTORY_CATEGORIES,
  ORGANIZATIONS,
  PORPOISE_BOOKS,
  STRANDING_CONTACTS,
  type Channel,
  type DirectoryCategoryId,
  type DirectoryLink,
  type Organization,
  type PorpoiseBook,
} from "@/lib/jinhae/porpoise-directory";

const telHref = (number: string) => `tel:${number.replace(/[^0-9+]/g, "")}`;

function ChannelRow({ channel }: { channel: Channel }) {
  return (
    <div className={styles.contactRow}>
      <dt>{channel.label}</dt>
      <dd>
        {channel.phone ? <a href={telHref(channel.phone)}>{channel.phone}</a> : null}
        {channel.email ? (
          <a href={`mailto:${channel.email}`} className={styles.contactMail}>
            {channel.email}
          </a>
        ) : null}
        {channel.address ? <span className={styles.contactAddress}>{channel.address}</span> : null}
      </dd>
    </div>
  );
}

function LinkList({ links }: { links: DirectoryLink[] }) {
  if (links.length === 0) return null;
  return (
    <div className={styles.orgLinks}>
      {links.map((link) => (
        <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">
          {link.label}
        </a>
      ))}
    </div>
  );
}

function OrgCard({ org }: { org: Organization }) {
  return (
    <article className={styles.contactCard}>
      <div className={styles.contactHead}>
        <h3>{org.name}</h3>
        <span className={styles.contactPlace}>{org.place}</span>
      </div>
      <p className={styles.contactRole}>{org.role}</p>
      <div className={styles.tagRow}>
        {org.tags.map((tag) => (
          <span key={tag} className={styles.tag}>
            {tag}
          </span>
        ))}
      </div>
      {org.channels.length > 0 ? (
        <dl className={styles.contactFacts}>
          {org.channels.map((channel) => (
            <ChannelRow key={`${channel.label}-${channel.phone ?? channel.email ?? channel.address ?? ""}`} channel={channel} />
          ))}
        </dl>
      ) : null}
      <LinkList links={org.links} />
    </article>
  );
}

function BookCard({ book }: { book: PorpoiseBook }) {
  const meta = [book.publisher, book.year].filter(Boolean).join(" · ");
  return (
    <article className={`${styles.contactCard} ${styles.bookCard}`}>
      <div className={styles.contactHead}>
        <h3>{book.title}</h3>
        <span className={styles.contactPlace}>{book.kind}</span>
      </div>
      <p className={styles.bookCredits}>{book.credits}</p>
      {meta ? <p className={styles.bookMeta}>{meta}</p> : null}
      <p className={styles.contactRole}>{book.blurb}</p>
      {book.channels?.length ? (
        <dl className={styles.contactFacts}>
          {book.channels.map((channel) => (
            <ChannelRow key={`${channel.label}-${channel.phone ?? ""}`} channel={channel} />
          ))}
        </dl>
      ) : null}
      {book.links?.length ? <LinkList links={book.links} /> : null}
    </article>
  );
}

export default function PorpoiseDirectory() {
  const [active, setActive] = useState<DirectoryCategoryId>("field");

  const counts = useMemo<Record<DirectoryCategoryId, number>>(
    () => ({
      field: ORGANIZATIONS.filter((org) => org.category === "field").length,
      civic: ORGANIZATIONS.filter((org) => org.category === "civic").length,
      books: PORPOISE_BOOKS.length,
    }),
    [],
  );

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const order = DIRECTORY_CATEGORIES.map((category) => category.id);
    const index = order.indexOf(active);
    let next = index;
    if (event.key === "ArrowRight") next = (index + 1) % order.length;
    else if (event.key === "ArrowLeft") next = (index - 1 + order.length) % order.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = order.length - 1;
    else return;
    event.preventDefault();
    const nextId = order[next];
    setActive(nextId);
    document.getElementById(`directory-tab-${nextId}`)?.focus();
  }

  return (
    <div className={styles.directoryWrap}>
      <div className={styles.emergency}>
        <div className={styles.emergencyIntro}>
          <p className={styles.eyebrow}>STRANDING · BYCATCH</p>
          <h3>좌초·혼획을 만났다면.</h3>
          <p>
            아래 번호로 알려 주세요. 발견한 위치와 개체 상태를 함께 전하면 대응이 빨라져요. 죽은 개체도 기록이
            되니 그대로 두고 알려 주세요.
          </p>
        </div>
        <ul className={styles.emergencyList}>
          {STRANDING_CONTACTS.map((contact) => (
            <li key={contact.label}>
              <span className={styles.emergencyLabel}>{contact.label}</span>
              {contact.number ? (
                <a href={telHref(contact.number)}>{contact.number}</a>
              ) : (
                <span className={styles.emergencyNoNumber}>{contact.note}</span>
              )}
              {contact.number ? <small>{contact.note}</small> : null}
            </li>
          ))}
        </ul>
      </div>

      <div className={styles.dirTabs} role="tablist" aria-label="상괭이 연락처·자료 분류" onKeyDown={handleKeyDown}>
        {DIRECTORY_CATEGORIES.map((category) => (
          <button
            key={category.id}
            id={`directory-tab-${category.id}`}
            type="button"
            role="tab"
            aria-selected={active === category.id}
            aria-controls={`directory-panel-${category.id}`}
            tabIndex={active === category.id ? 0 : -1}
            className={styles.dirTab}
            onClick={() => setActive(category.id)}
          >
            <span className={styles.dirTabLabel}>{category.label}</span>
            <span className={styles.dirTabCount}>{counts[category.id]}</span>
          </button>
        ))}
      </div>

      {DIRECTORY_CATEGORIES.map((category) => {
        const isActive = category.id === active;
        return (
          <div
            key={category.id}
            id={`directory-panel-${category.id}`}
            role="tabpanel"
            aria-labelledby={`directory-tab-${category.id}`}
            tabIndex={isActive ? 0 : -1}
            hidden={!isActive}
            className={styles.dirPanel}
          >
            <p className={styles.dirIntro}>
              <span>{category.caption}</span>
              {category.intro}
            </p>

            <div className={styles.directory}>
              {category.id === "books"
                ? PORPOISE_BOOKS.map((book) => <BookCard key={book.id} book={book} />)
                : ORGANIZATIONS.filter((org) => org.category === category.id).map((org) => (
                    <OrgCard key={org.id} org={org} />
                  ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
