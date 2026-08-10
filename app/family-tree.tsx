"use client";

import { useMemo, useState } from "react";
import { familyRoot, type FamilyNode, totalGenerations, totalKnownNames } from "./family-data";

const generationRoles = [
  "Founder",
  "Child of the founders",
  "Grandchild",
  "Great-grandchild",
  "Great-great-grandchild",
];

function slug(value: string) {
  return value
    .toLowerCase()
    .replace(/\([^)]*\)/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function initials(name: string) {
  if (/tbc/i.test(name)) return "?";
  return name
    .replace(/\([^)]*\)/g, "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

function subtreeText(node: FamilyNode): string {
  return [node.name, ...node.children.map(subtreeText)].join(" ").toLowerCase();
}

function countDescendants(node: FamilyNode): number {
  return node.children.reduce((count, child) => count + 1 + countDescendants(child), 0);
}

function collectExpandableIds(node: FamilyNode, path: string, ids: string[]) {
  if (node.children.length) ids.push(path);
  node.children.forEach((child, index) => collectExpandableIds(child, `${path}-${index}`, ids));
  return ids;
}

function PersonTile({
  node,
  generation,
  role,
  compact = false,
}: {
  node: FamilyNode;
  generation: number;
  role?: string;
  compact?: boolean;
}) {
  const pending = /tbc/i.test(node.name);
  const label = role ?? generationRoles[Math.min(generation, generationRoles.length - 1)];

  return (
    <div className={`person-tile ${node.kind === "partner" ? "partner-tile" : ""} ${compact ? "compact" : ""}`}>
      <span className="initials" aria-hidden="true">
        {initials(node.name)}
      </span>
      <span className="person-copy">
        <span className="relationship-label">{label}</span>
        <strong>{node.name}</strong>
      </span>
      {pending && <span className="pending-label">To confirm</span>}
    </div>
  );
}

function LineageNode({
  node,
  generation,
  path,
  openNodes,
  toggleNode,
  query,
}: {
  node: FamilyNode;
  generation: number;
  path: string;
  openNodes: Set<string>;
  toggleNode: (id: string) => void;
  query: string;
}) {
  const hasFamily = node.children.length > 0;
  const isOpen = query ? subtreeText(node).includes(query) : openNodes.has(path);
  const panelId = `family-${path}`;

  if (!hasFamily) {
    return <PersonTile node={node} generation={generation} compact />;
  }

  return (
    <article className="lineage-node">
      <div className="lineage-summary">
        <PersonTile node={node} generation={generation} />
        <button
          className="family-toggle"
          type="button"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={() => toggleNode(path)}
        >
          <span>{isOpen ? "Hide family" : "View family"}</span>
          <span className="toggle-count">{countDescendants(node)}</span>
          <span className="chevron" aria-hidden="true">⌄</span>
        </button>
      </div>

      <div className="lineage-panel" id={panelId} hidden={!isOpen}>
        {node.children.map((child, index) => {
          const childPath = `${path}-${index}`;
          if (child.kind !== "partner") {
            return (
              <LineageNode
                key={childPath}
                node={child}
                generation={generation + 1}
                path={childPath}
                openNodes={openNodes}
                toggleNode={toggleNode}
                query={query}
              />
            );
          }

          return (
            <section className="family-unit" key={childPath} aria-label={`${node.name} and ${child.name}`}>
              <div className="union-row">
                <span className="union-mark" aria-hidden="true">&amp;</span>
                <PersonTile node={child} generation={generation} role="Spouse / partner" compact />
              </div>
              {child.children.length > 0 && (
                <div className="children-group">
                  <div className="children-heading">
                    <span>Children</span>
                    <span>{child.children.length}</span>
                  </div>
                  <div className="children-grid">
                    {child.children.map((descendant, descendantIndex) => {
                      const descendantPath = `${childPath}-${descendantIndex}`;
                      return (
                        <LineageNode
                          key={descendantPath}
                          node={descendant}
                          generation={generation + 1}
                          path={descendantPath}
                          openNodes={openNodes}
                          toggleNode={toggleNode}
                          query={query}
                        />
                      );
                    })}
                  </div>
                </div>
              )}
            </section>
          );
        })}
      </div>
    </article>
  );
}

function FamilyBranch({
  mother,
  branchIndex,
  openNodes,
  toggleNode,
  query,
}: {
  mother: FamilyNode;
  branchIndex: number;
  openNodes: Set<string>;
  toggleNode: (id: string) => void;
  query: string;
}) {
  const branchName = mother.name.includes("Hazvitaurwe") ? "Hazvitaurwe" : "Alice";
  const branchChildren = query
    ? mother.children.filter((child) => subtreeText(child).includes(query))
    : mother.children;
  const branchId = `${slug(branchName)}-branch`;

  return (
    <section className={`family-branch branch-${branchIndex + 1}`} id={branchId} aria-labelledby={`${branchId}-title`}>
      <div className="branch-intro">
        <div>
          <span className="eyebrow">Family branch {branchIndex + 1}</span>
          <h2 id={`${branchId}-title`}>The {branchName} branch</h2>
          <p>Children and descendants are shown in the original family order.</p>
        </div>
        <PersonTile node={mother} generation={0} role="Matriarch · Mother" />
      </div>

      {branchChildren.length > 0 ? (
        <div className="branch-list">
          {branchChildren.map((child, index) => (
            <LineageNode
              key={`${branchIndex}-${index}`}
              node={child}
              generation={1}
              path={`${branchIndex}-${index}`}
              openNodes={openNodes}
              toggleNode={toggleNode}
              query={query}
            />
          ))}
        </div>
      ) : (
        <p className="empty-branch">No matching names in this branch.</p>
      )}
    </section>
  );
}

export default function FamilyTree() {
  const [queryValue, setQueryValue] = useState("");
  const [openNodes, setOpenNodes] = useState<Set<string>>(new Set());
  const mothers = familyRoot.children;
  const query = queryValue.trim().toLowerCase();

  const allExpandableIds = useMemo(
    () => mothers.flatMap((mother, index) => collectExpandableIds(mother, `${index}`, [])),
    [mothers],
  );

  const matchingNames = useMemo(() => {
    if (!query) return 0;
    let count = 0;
    const visit = (node: FamilyNode) => {
      if (node.name.toLowerCase().includes(query)) count += 1;
      node.children.forEach(visit);
    };
    visit(familyRoot);
    return count;
  }, [query]);

  const toggleNode = (id: string) => {
    setOpenNodes((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const everythingOpen = openNodes.size === allExpandableIds.length;

  return (
    <>
      <a className="skip-link" href="#family-directory">Skip to family directory</a>

      <header className="site-header">
        <a className="brand" href="#top" aria-label="Nyamutumbu family tree home">
          <span className="brand-mark" aria-hidden="true">N</span>
          <span>
            <strong>Nyamutumbu</strong>
            <small>Family Tree</small>
          </span>
        </a>
        <nav className="header-nav" aria-label="Family branches">
          <a href="#alice-branch">Alice branch</a>
          <a href="#hazvitaurwe-branch">Hazvitaurwe branch</a>
        </nav>
        <button className="print-button" type="button" onClick={() => window.print()}>
          <span aria-hidden="true">↗</span> Print family tree
        </button>
      </header>

      <main id="top">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <span className="eyebrow">Our roots · Our people · Our story</span>
            <h1 id="hero-title">One family.<br />Five generations.</h1>
            <p>
              Explore the Nyamutumbu family through a clearer, living record—organised by branch,
              generation and relationship, while preserving the original family order.
            </p>
            <div className="hero-actions">
              <a className="primary-action" href="#family-directory">Explore the family</a>
              <a className="text-action" href="#how-to-read">How to read the tree <span aria-hidden="true">↓</span></a>
            </div>
          </div>

          <div className="founders" aria-label="Founding family">
            <span className="founders-label">The family begins here</span>
            <PersonTile node={familyRoot} generation={0} role="Patriarch · Father" />
            <div className="founder-line" aria-hidden="true"><span /></div>
            <div className="mother-pair">
              {mothers.map((mother, index) => (
                <a href={`#${index === 0 ? "alice" : "hazvitaurwe"}-branch`} className="mother-card" key={mother.name}>
                  <span className="initials">{initials(mother.name)}</span>
                  <span>
                    <small>Matriarch · Mother</small>
                    <strong>{mother.name}</strong>
                  </span>
                  <span aria-hidden="true">↘</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="family-stats" aria-label="Family tree overview">
          <div><strong>{totalKnownNames}</strong><span>recorded names</span></div>
          <div><strong>{totalGenerations}</strong><span>generations</span></div>
          <div><strong>2</strong><span>matriarchal branches</span></div>
          <p>Names marked “to confirm” remain visible so the family record can keep growing.</p>
        </section>

        <section className="reading-guide" id="how-to-read" aria-labelledby="guide-title">
          <div>
            <span className="eyebrow">A simpler way to explore</span>
            <h2 id="guide-title">Follow one branch at a time.</h2>
          </div>
          <ol>
            <li><span>01</span><p><strong>Choose a branch</strong>Start with one of the two mothers below.</p></li>
            <li><span>02</span><p><strong>Open a family</strong>Each child keeps the correct birth-order position.</p></li>
            <li><span>03</span><p><strong>Follow the labels</strong>See spouses, children and each generation clearly.</p></li>
          </ol>
        </section>

        <section className="directory" id="family-directory" aria-labelledby="directory-title">
          <div className="directory-heading">
            <div>
              <span className="eyebrow">Family directory</span>
              <h2 id="directory-title">Find your place in the story.</h2>
            </div>
            <div className="directory-tools">
              <label className="search-box">
                <span aria-hidden="true">⌕</span>
                <span className="sr-only">Search family names</span>
                <input
                  type="search"
                  value={queryValue}
                  onChange={(event) => setQueryValue(event.target.value)}
                  placeholder="Search a family name"
                />
                {queryValue && (
                  <button type="button" onClick={() => setQueryValue("")} aria-label="Clear search">×</button>
                )}
              </label>
              <button
                className="expand-button"
                type="button"
                onClick={() => setOpenNodes(everythingOpen ? new Set() : new Set(allExpandableIds))}
              >
                {everythingOpen ? "Collapse all" : "Expand all"}
              </button>
            </div>
          </div>

          <p className="search-status" aria-live="polite">
            {query ? `${matchingNames} ${matchingNames === 1 ? "name" : "names"} match “${queryValue.trim()}”` : "Select “View family” to reveal each line of descendants."}
          </p>

          <div className="branches">
            {mothers.map((mother, index) => (
              <FamilyBranch
                key={mother.name}
                mother={mother}
                branchIndex={index}
                openNodes={openNodes}
                toggleNode={toggleNode}
                query={query}
              />
            ))}
          </div>
        </section>
      </main>

      <footer>
        <span className="brand-mark" aria-hidden="true">N</span>
        <p><strong>The Nyamutumbu Family</strong><br />A living record for generations to come.</p>
        <a href="#top">Back to top ↑</a>
      </footer>
    </>
  );
}
