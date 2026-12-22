import { useEffect, useRef, useState } from 'react';
import { Building2, ChevronDown, Loader2 } from 'lucide-react';
import useShortStayListings, { ListingSort } from '../../hooks/useShortStayListings';
import PublicPropertyCard from './PublicPropertyCard';

interface InfiniteShortStayGridProps {
  city?: string;
  limit?: number;
  emptyTitle?: string;
  emptyMessage?: string;
  loadMoreMode?: 'automatic' | 'button';
  showSort?: boolean;
}

const InfiniteShortStayGrid: React.FC<InfiniteShortStayGridProps> = ({
  city,
  limit,
  emptyTitle = 'New stays are on the way',
  emptyMessage = 'Join FindShelta and be the first to know when a short stay becomes available.',
  loadMoreMode = 'automatic',
  showSort = false,
}) => {
  const [sort, setSort] = useState<ListingSort>('price-asc');
  const { properties, loading, loadingMore, hasMore, error, loadMore } = useShortStayListings(city, sort);
  const sentinelRef = useRef<HTMLDivElement | null>(null);
  const displayedProperties = limit ? properties.slice(0, limit) : properties;

  useEffect(() => {
    if (limit || loadMoreMode === 'button' || !hasMore || loading) return;
    const node = sentinelRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) loadMore();
      },
      { rootMargin: '320px 0px' }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [hasMore, limit, loadMore, loadMoreMode, loading]);

  if (loading) {
    return (
      <div className="flex items-center justify-center gap-2 py-16 text-sm text-[color:var(--text-muted)]">
        <Loader2 className="h-5 w-5 animate-spin text-[color:var(--brand)]" /> Loading available stays…
      </div>
    );
  }

  if (error) {
    return <div className="rounded-2xl border border-rose-200 bg-rose-50 p-6 text-center text-sm text-rose-700">{error}</div>;
  }

  if (properties.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-[color:var(--border)] bg-[color:var(--surface)] px-6 py-14 text-center">
        <Building2 className="mx-auto h-9 w-9 text-[color:var(--brand)]" />
        <h3 className="mt-3 text-xl font-bold text-[color:var(--text)]">{emptyTitle}</h3>
        <p className="mx-auto mt-2 max-w-lg text-sm text-[color:var(--text-muted)]">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <>
      {showSort && (
        <div className="mb-6 flex justify-end">
          <label className="relative inline-flex min-w-56 items-center border border-[color:var(--border)] bg-[color:var(--surface-solid)]">
            <span className="sr-only">Sort listings</span>
            <select value={sort} onChange={(event) => setSort(event.target.value as ListingSort)} className="min-h-11 w-full appearance-none bg-transparent px-4 pr-10 text-sm font-bold text-[color:var(--text)] outline-none">
              <option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option>
              <option value="newest">Newest listings</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 h-4 w-4 text-[color:var(--text-muted)]" />
          </label>
        </div>
      )}
      <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
        {displayedProperties.map((property, index) => (
          <div key={property.id} style={{ animationDelay: `${Math.min(index, 8) * 45}ms` }} className="app-card">
            <PublicPropertyCard property={property} />
          </div>
        ))}
      </div>
      {!limit && <div ref={sentinelRef} className="h-4" aria-hidden="true" />}
      {!limit && loadMoreMode === 'button' && hasMore && (
        <div className="flex justify-center py-9">
          <button type="button" onClick={loadMore} className="brand-button min-h-12 px-7 text-sm font-extrabold">Load more stays</button>
        </div>
      )}
      {!limit && loadingMore && (
        <div className="flex items-center justify-center gap-2 py-8 text-sm text-[color:var(--text-muted)]">
          <Loader2 className="h-5 w-5 animate-spin text-[color:var(--brand)]" /> Loading more stays…
        </div>
      )}
      {!limit && !hasMore && properties.length > 12 && (
        <p className="py-8 text-center text-sm font-medium text-[color:var(--text-muted)]">
          You’ve seen all available properties.
        </p>
      )}
    </>
  );
};

export default InfiniteShortStayGrid;
