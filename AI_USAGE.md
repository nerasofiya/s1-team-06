# AI usage log

## Week 1- Tool(s):- What I asked for:- What I kept, changed or rejected, and why:- One thing the AI got wrong and how I fixed it:

## Week 2- Tool(s):Google Gemini 
What I asked for:I showed a screenshot of an overlapping button issue on the menu card and asked how to fix it.

What I kept, changed or rejected, and why: Based on the AI's explanation that the bug was caused by duplicate elements, I changed my MenuItemCard.jsx code by removing the second, empty button tag. One thing the AI got wrong and how I fixed it:

## Week 3- Tool(s): Google Gemini

What I asked for: Help with identifying the problem that cause no output on the web page.

What I kept, changed or rejected, and why:
Kept: The useState([]) empty list setup to prevent the application from crashing while it waits for the vendor data to finish loading.
Changed: Added res.json() data parsing to convert the incoming response into readable shop data so the blank page issue could be solved.

One thing the AI got wrong and how I fixed it:
The AI's mistake: The AI gave the wrong code so it didn't work and wasn't loading anything onto the webpage, specifically leaving out res.json() in the fetch logic which left the shop data completely empty.

How I fixed it: Updated the fetch implementation in App.jsx to properly include .then(res => res.json()) so the food shops could finally load and appear on the webpage. (Line 26-34)

## Week 4 - Tool(s): Google Gemini.

What I asked for: Help with search filters in VendorPage and fixing app crashes and warning messages in OrdersPage.

What I kept, changed or rejected, and why:

Kept: Safety checks (like [] defaults) so the app doesn't crash when lists are empty.

Changed: Cleaned up how lists are mapped out to fit React rules.

One thing the AI got wrong and how I fixed it: The AI use index for a list key without setting it up in the .map() function first, which caused an error. I fixed it by updating the code from orders.map((order)) to include index in the map parameters: orders.map((order, index) => ...) in OrdersPage.jsx code.

## Week 4- Tool(s): Google Gemini.

What I asked for: Help fixing blank screens and router context crashes (useLocation, useNavigate, useRoutes) when clicking vendor cards, navigating to the cart, or refreshing the page.

What I kept, changed, or rejected:

Kept: Kept <BrowserRouter> at the top-level entry point so the entire application shares the same navigation context.

Changed: Standardized every component and page (main.jsx, App.jsx, Layout.jsx, Header.jsx, VendorPage.jsx, and CartPage.jsx) to import router hooks and components exclusively from "react-router-dom".

Rejected: The AI suggested mixing imports between "react-router" and "react-router-dom"

One thing the AI got wrong and how I fixed it: The AI initially suggested switching imports back to "react-router", which caused component-level crashes like useLocation() in Header.jsx and useNavigate() in CartPage.jsx. I fixed it by editing every file in the project to just use "react-router-dom".

## Lab 6 - Tool(s): Google Gemini

What I Asked For
I asked for help finding why the menu search feature was not returning results by checking `src/services/vendors.js` and `src/pages/VendorPage.jsx`.

What I Kept or Changed
I kept `subscribeToMenuSearch` in `src/services/vendors.js` using `where("keywords", "array-contains", word)` to match menu keywords, and kept `VendorPage.jsx` connected to it with the `[id, searchTerm]` `useEffect` and `searchMenu ?? menu` fallback so the full menu still shows when nothing is searched.

One Thing the AI Got Wrong and How I Fixed It
When suggesting changes for the menu search flow, the AI initially proposed adding an extra helper function instead of keeping the query simple inside `subscribeToMenuSearch`. I fixed this by sticking with `subscribeToMenuSearch` in `src/services/vendors.js` so the search stayed clean and matched the instructions in the lab sheets.

## Lab 7 - Tool(s): Google Gemini
What I asked:
1. How to ensure menu items display properly across the app by rendering `photoUrl` images in `MenuItemCard.jsx` (falling back to a letter thumbnail when missing).
2. Fixing why incoming orders on the vendor dashboard were literally displaying `$ {i.name}` instead of the actual item names.

What I kept or changed:
1. Kept the conditional `photoUrl` rendering in `MenuItemCard.jsx` so it fits existing component styling and naming conventions.
2. Fixed the line (`${i.name}`) in `VendorOrders.jsx`.

One thing the AI got wrong and how I fixed it:
1. -
2. The AI initially assumed the broken order item text (`$ {i.name}`) on the vendor dashboard was inside `DashboardPage.jsx`; I checked and located it in the `VendorOrders.jsx` instead, located the newline splitting `$` from `{i.name}`, and fixed the template literal on one line.

<br>

## 2415246 - feature Favourites
- Tool(s): Qwen AI
- What I asked: 
  I asked to help me understand implementing the Favourites feature.
- What AI gave: 
  The AI guide me step by step with full explanations on how to implement the Favourites feature. However, there are incomplete codes, and the AI doesn't follow the group project rules.
- What I changed: 
  To follow the group project rules, I moved the feature files into `src/features/favourites/`, changed some codes, and added `useFavourites.js` hook. I added missing code such as when the items shown as "Sold out". I also updated `MenuItemCard.jsx` and `MenuList.jsx` to pass the heart button props.

## 2410350 - feature Allergen & Halal
- Tool(s): Gemini
- What I asked for: Debugging runtime errors, building and restoring the allergen and halal filtering and badge components (AllergenHalalBadges, AllergenHalalFilter, MenuItemCard, and VendorPage), and verifying the feature worked properly before pushing to GitHub.
- What I kept, changed or rejected, and why:
Kept the halal and allergen filtering logic in VendorPage.jsx
Rejected mixing filtering state into AllergenHalalBadges.jsx so display logic stays separated from menu filtering logic.
- One thing the AI got wrong and how I fixed it:
Filter code referencing halalOnly ended up inside AllergenHalalBadges.jsx, causing an Uncaught ReferenceError: halalOnly is not defined crash on render; I fixed it by removing the filter check from AllergenHalalBadges.jsx so it only reads item props and keeping all halalOnly and excludedAllergens filtering inside VendorPage.jsx.

## 2410656 - ratings and reviews
- Tool(s): Claude
-What I asked for: Debugging errors, help build the ratings and reviews feature and help with firebase console rules. Help me understand how to start 
- What I kept, changed or rejected, and why: changed file paths and mismatch names. kept the rate and reviews features
- One thing the AI got wrong and how I fixed it: didnt show the reviews on the vendor page so i fixed it by building the feature in the dashboard page.

## 2413546 - Feature Promotions
- Tool(s): Google Gemini
-What I asked for: Help build the promotion features and firestore rules. Help with the upgrading the layout,  debugging errors as well as guiding on the steps to create the features.
- What I kept, changed or rejected, and why: kept the feature functions. I changed a bit of the layout and the mismatched file names. I also separated the files to match what it does so that it will look more organized.
- One thing the AI got wrong and how I fixed it: for the promotion manager, it did not show the placeholders clearly like what is each textboxes meant for so I changed it so that it shows clearly and easier to understand. I also make the UI prettier for it. 

## 2416464 - Feature Opening Hours & Sold Out
- Tool(s): Google Gemini
- What I asked for: How to update opening hours and sold-out status in Firestore, debugging a Vite import error in `DashboardPage.jsx`
- What I kept, changed or rejected, and why: Kept the `updateDoc` syntax for saving hours and item availability, while I built the feature files in `src/features/opening-soldout/` (`openingSoldOut.js` and `OpeningSoldOutEditor.jsx`), connected the menu subscription in `DashboardPage.jsx`, adjusted the layout to match the dashboard, and tested the sold-out display myself. 
- One thing the AI got wrong and how I fixed it: The AI wrote the import path with an extra hyphen (`../features/opening-sold-out/OpeningSoldOutEditor.jsx`) which caused a Vite import crash, so I checked my actual folder name in VS Code and fixed the import path myself.