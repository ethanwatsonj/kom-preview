export function ArticleHeader({ title, url }: { title: string; url: string }) {
  const commons = url.includes("commons.wikimedia.org");
  return (
    <div data-read className="min-h-0 flex-1 overflow-y-auto bg-white text-[#202122]">
      <header className="flex h-12 items-center gap-3 border-b border-[#a2a9b1] px-4">
        <span className="font-serif text-[15px] leading-none tracking-[0.14em]">{commons ? "COMMONS" : "WIKIPEDIA"}</span>
        <span className="text-[11px] text-[#54595d]">{commons ? "Wikimedia Commons" : "The Free Encyclopedia"}</span>
      </header>
      <div className="px-6 pt-6">
        <h1 className="border-b border-[#a2a9b1] pb-1.5 font-serif text-[1.9rem] leading-tight font-normal">{title}</h1>
        <p className="pt-1.5 text-[13px] text-[#54595d]">
          {commons ? "From Wikimedia Commons, the free media repository" : "From Wikipedia, the free encyclopedia"}
        </p>
      </div>
    </div>
  );
}
