# STYLING INFO

## Z Index
It is important for the functionality of the app that elements are stacked properly. There are two types of stacking: "global stacking" and "local stacking". Local is using indexes of often around 1 or 2, simply to order two specific elements around each other and do not affect global scope.

However, global stacking refers to elements that greatly influence others, such as the header. These need to be arranged properly or the app can become unusable. To ensure these remain in a correct order, any significant globally-stacked elements should be listed here, and these should be updated if their Z index changes.

```
99: initial load screen
--
50: toaster, toast (+1 for each toast that already exists at the time)
--
40: dialog (+2 for each dialog layer)
--
39: dialog overlay (+2 for each dialog layer)
--
30: dropmenu
--
20: header / footer
--
```