'use client';

import { useInfiniteQuery } from '@tanstack/react-query';
import CarList from '@/components/CarList/CarList';
import { getCars } from '@/lib/api';

export default function CatalogClient() {
  const { data, isPending, isError } = useInfiniteQuery({
    queryKey: ['cars'],
    queryFn: ({ pageParam }) => getCars({ page: pageParam }),
    initialPageParam: 1,
    getNextPageParam: lastPage =>
      Number(lastPage.page) < lastPage.totalPages ? Number(lastPage.page) + 1 : undefined,
  });

  if (isPending) return <p>Loading cars...</p>;
  if (isError) return <p>Something went wrong. Please try again later.</p>;

  const cars = data.pages.flatMap(page => page.cars);

  return <CarList cars={cars} />;
}
