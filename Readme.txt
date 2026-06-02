
Framework:
Plain HTML5, CSS3 and JavaScript were used. No external framework was used.

Layout:
The page is designed as an admin dashboard with:
- Fixed left sidebar
- Top header
- Breadcrumb section
- Main content card
- Search criteria filter section
- Empty state view
- Access control result table

Grid System:
CSS Grid is used for arranging the filter fields.
Flexbox is used for sidebar icons, header alignment, chips, buttons and table action icons.

Breakpoints:
Desktop: 1200px and above
Tablet: 768px to 1199px
Mobile: below 768px

Responsive Behaviour:
On desktop, form fields are shown in a three-column layout.
On tablet, form fields change to two columns.
On mobile, form fields stack vertically.
The table supports horizontal scrolling on smaller screens.

Interactions:
Clicking Search displays the Access Controls table.
Clicking Clear hides the table and shows the empty state.
Table rows include hover effects.
Action icons are added for View and Edit.

File Structure:
output/
  index.html
  css/
    style.css
  js/
    script.js

Run Steps:
1. Extract the zip file.
2. Open the output folder.
3. Open index.html in Chrome, Edge, Firefox or Safari.
4. No installation is required.
5. No node_modules folder is required.

Browser Support:
Latest versions of Chrome, Edge, Firefox and Safari.