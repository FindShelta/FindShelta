# FindShelta city data review for Bennett

Prepared for approval before the cleanup SQL is applied.

## Standard values

| City | State |
| --- | --- |
| Lagos | Lagos |
| Abuja | Federal Capital Territory |
| Enugu | Enugu |
| Calabar | Cross River |

The listing form now uses these dropdown-backed values. Existing neighbourhood information remains in `location_address`; `location_city` becomes the actual city so every filter has one reliable field.

## Known wrongly filed listings

| Listing ID | Current location | Proposed location |
| --- | --- | --- |
| `c8f48891-ad55-4e33-9f86-799e36b0eb91` | Independence Layout, Enugu filed under Lagos | Enugu, Enugu |
| `eeab888b-073e-46cb-9798-44e0864d689b` | Ogui Road, Enugu filed under Lagos | Enugu, Enugu |
| `d0171187-3043-4d32-a559-26893c7cb448` | Gwarinpa, Abuja filed under Lagos | Abuja, Federal Capital Territory |
| `1dc75867-0264-408b-b124-4c61a004e5fa` | Calabar with `Cross river ` and Lagos in the address | Calabar, Cross River; remove the incorrect Lagos suffix |
| `2c988e0a-77f0-4014-bb70-aab1351fa1c0` | Calabar with `Cross river ` and Lagos in the address | Calabar, Cross River; remove the incorrect Lagos suffix |

## Formatting cleanup

- `Enugu.`, `enugu`, and `Enugu State` become city `Enugu`, state `Enugu`.
- `Abuja` and `FCT` state variants become city `Abuja`, state `Federal Capital Territory`.
- Lowercase Lagos variants become city/state `Lagos`.
- `Cross river ` becomes city `Calabar`, state `Cross River`.

The proposed SQL is in `supabase/review/normalize_listing_locations_after_approval.sql`. It is intentionally outside the migrations directory and must only be moved/applied after Bennett approves this list.
