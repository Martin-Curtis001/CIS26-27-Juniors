Flexible box / Flexbox -  CSS layout mode that provides a efficent way to lay out elements in a container so the elements behave predictably when the container is sized or viewed on different screen sizes.

Flex container - An element that has the CSS property to display set on flex. 
.items {
    display: flex;
}

A flex item - Is a child element of a flex container that is positioned and sized according to various CSS flexbox properties.

# Flex container properties

Flex-direction - property defines the direction of flex items within the container using values: row, row-reverse, column, column-reverese.

Gap- property defines space between flex items.
Ex: gap: 2px;  

Justify-content - This content justifies that flex items within the container using values: flex-start, flex-end, center, space-between, space-around, space-evenly.

flex-wrap - This value determines if or how flex items wrap onto multiple rows when the container is not wide enough to hold all items, using values: nowrap, wrap, wrap-reverse.

# Flex item properties

Flex-basis - Sets the initial length of a flex item. The values can be auto, a percentage, a length unit (px, em, rem).

Flex-grow - property that sets a proportion that determines how much of the avaliable container space should be assigned to the item. The default is 0, the meaning the size should be based on the items.

Flex-shrink - property sets a proportion that determines that items minimal size. the default is 1, meaning the size should shrink at the same rate as other items when the other container width shrink. A value of 0 means the item should not change sizes when the container width shrinks.

# The flex property

Th shorthand property flex specifies flex-grow, flex-shrink, and flex-basis together. Ex. flex: 0 1 auto;