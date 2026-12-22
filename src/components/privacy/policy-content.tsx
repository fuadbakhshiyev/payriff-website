import { policy } from "./policy";
import { TableOfContents } from "./table-of-contents";

const toc = policy.map(({ id, title }) => ({ id, title }));

export function PolicyContent() {
  return (
    <div className="mx-auto flex w-full max-w-[1320px] justify-between gap-12 px-5 xl:gap-20">
      <div className="flex min-w-0 flex-col gap-8 lg:max-w-[960px] lg:flex-1 lg:gap-12">
        {policy.map(({ id, title, blocks }) => (
          <section key={id} id={id} tabIndex={-1} aria-labelledby={`${id}-title`} data-reveal="" className="flex flex-col gap-4 text-sm/5 outline-none lg:text-lg/6">
            <h2 id={`${id}-title`} className="text-lg/6 font-semibold lg:text-[28px]/9">
              {title}
            </h2>
            {blocks.map((block) =>
              typeof block === "string" ? (
                <p key={block}>{block}</p>
              ) : (
                <ul key={block[0]} className="flex flex-col gap-3 pt-2">
                  {block.map((item) => (
                    <li key={item} className="relative pl-5 before:absolute before:top-1.5 before:left-0 before:size-2 before:rounded-full before:bg-brand-icon lg:before:top-2">
                      {item}
                    </li>
                  ))}
                </ul>
              ),
            )}
          </section>
        ))}
      </div>
      <TableOfContents items={toc} />
    </div>
  );
}
