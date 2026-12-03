# Week 1 reflection
 
1. What is the difference between building a UI imperatively (plain DOM code) and 
declaratively (React)?
  - Imperative UI building (plain DOM code) requires you to specify how to achieve a result step-by-step,
    whereas declarative UI building (React) lets you specify what the UI should look like based on your current state.
 
2. Why must a component name start with a capital letter?
  - A component name must start with a capital letter so that React can differentiate the component with a HTML tag.
 
3. What does a fragment <>...</> do, and why not just use a <div>?
  -  Fragment <>...</> lets you group multiple elements without adding an extra DOM element to the page.
  -  <div> creates unnecessary DOM nodes that break CSS layouts.
 
4. Name one benefit of splitting the UI into small components.
   - One benefit is the reusability, small components can be used in different parts of the application.

# Lab 6 reflection
Soft-cancelling is better for the shop because keeping the order record with `status: "Cancelled"` lets the vendor keep track of past orders, ingredients used, and any customer issues instead of losing that information. Hiding cancelled orders on the screen still keeps the active order list clean and easy to read, while saving the full order history in case it is needed later.

# Lab 7 reflection
1. One Rule Explained (menu Rule)
match /menu/{itemId} {
  allow read: if true;
  allow write: if isAdmin() || (signedIn() && vendorOwner(vendorId) == request.auth.uid); }
The match /menu/{itemId} line targets all menu item document inside vendor's menu so permissions apply per item. The allow read: if true; line lets anyone browse menu items so website can load menus publicly. The allow write: line restricts creating, updating, or deleting menu items to users who pass logical OR condition. Specifically,request is allowed if isAdmin() is true, or if user is authenticated (signedIn()) and their request.auth.uid matches vendorOwner(vendorId) for the shop. Because of || operator, anyone who is not admin or stall owner including students or other vendors fails both sides of condition and is blocked by Firestore. Even logged-in student who guesses the path and sends direct write request is stopped because it doesn't satisfy isAdmin() or own that vendorId.

2. Who Can Read and Write users, vendors, menu, and orders
-In my Firestore security rules, read and write access across users, vendors, menu, and orders is separated by accounts role.
-For users, only the account holder or an admin can access a user profile, and updates are restricted so users cannot change their own role.
-For vendors and menu, anyone can read shop and menu listings to browse food options, while only the matching vendor owner or an admin can write changes to the shop or its menu items.
-For orders, a student can read and create their own orders and only cancel/delete when the order is still Received, while the vendor owning that stall can read incoming orders and advance their status.
-Anyone outside these specific role such as another student trying to read someone else's order or delete a Preparing order is denied by Firestore.

3. Why Hiding Buttons in React Is Not Enough and What Actually Stops It
Hiding vendor buttons or forms in React only changes what appears in browser UI, not what requests can be sent to backend. Student can open browser developer tools, inspect frontend bundle or network traffic, or call Firestore SDK/REST API directly to send update request to menu document. If security only lived in React components, direct request still reach Firestore and modify menu price. What  stops student from changing any component is authorization inside firestore.rules. When student sends unauthorized update to /vendors/{vendorId}/menu/{itemId}, Firestore evaluates rule against request.auth and rejects operation before database can be modified. 
