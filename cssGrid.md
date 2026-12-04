# CSS grid layout

Grid layout - CSS layout mode that divides a webpage into a revtangular grid in which to position pages elements. Unlike Flexbox, this is a two-dimentional layout.

Grid container - Any element that has the CSS property set to display grid will create a block-level grid container or a inline-grid.
EX> <div style=display: grid;></div>

Grid item - child element of a grid container that is by default placed into a single grid cell

Grid-templete-columns - this is the property that defines the grid containers the number of columns and optionaly the width of each column.
EX> grid-template-columns: 50px 90px auto auto;

=4 columns, 1st 50px wide, 2nd 90px wide, 3rd & 4th = with split evenly across whatever space is left.

# controlling the grid containers

gap- this property difines the gap between each grip row and column.
EX> gap: 5px 25px

Grid-templat-rows - this property defines the height of each row.
EX> grid-template-rows: 20px 40px; 1st row is 20 px high, second row is 40px high.

justify - content - this property horizontaly aligns the grid items inside the grid container using values:
start,end,center,stretch, space-around, space-between, space-evenly

align-content: this property vertically aligns grid items inside the grid container using values:
start,end,center,stretch, space-around, space-between, space-evenly

# controlling grid item placement

grid-row: this property lists the grid items starting and ending row lines numbers.
EX> grid-row: 1/3;

grid-column: this property lists grid items start and ending clumn line numbers.
EX> grid-column: 1/4;

grid-area: this property lists grid items start and ending row and column line numbers.
EX> grid-area: 2 / 3 / 4;

# naming grid items (sections)
grid-area - this concept names sections of the grid and allows you to assign elements to certain sections.

grid-template-areas - this property specifys the grid layout by using a named grid items.