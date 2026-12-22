-- REVIEW ONLY. Apply after Bennett approves docs/december-city-normalization-review.md.
begin;

update public.listings
set location_city = 'Enugu', location_state = 'Enugu'
where lower(concat_ws(' ', location_city, location_state, location_address)) like '%enugu%';

update public.listings
set location_city = 'Abuja', location_state = 'Federal Capital Territory'
where lower(concat_ws(' ', location_city, location_state, location_address)) similar to '%(abuja|fct|federal capital territory)%';

update public.listings
set location_city = 'Calabar',
    location_state = 'Cross River',
    location_address = regexp_replace(location_address, ',?\s*Lagos\s*$', '', 'i')
where lower(concat_ws(' ', location_city, location_state, location_address)) similar to '%(calabar|cross river)%';

update public.listings
set location_city = 'Lagos', location_state = 'Lagos'
where lower(concat_ws(' ', location_city, location_state, location_address)) like '%lagos%'
  and id not in (
    'c8f48891-ad55-4e33-9f86-799e36b0eb91',
    'eeab888b-073e-46cb-9798-44e0864d689b',
    'd0171187-3043-4d32-a559-26893c7cb448'
  );

update public.listings set location_city = 'Enugu', location_state = 'Enugu'
where id in ('c8f48891-ad55-4e33-9f86-799e36b0eb91', 'eeab888b-073e-46cb-9798-44e0864d689b');

update public.listings set location_city = 'Abuja', location_state = 'Federal Capital Territory'
where id = 'd0171187-3043-4d32-a559-26893c7cb448';

select id, title, location_city, location_state, location_address
from public.listings
order by location_city, title;

commit;
