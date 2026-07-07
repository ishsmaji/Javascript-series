console.log("Running on Console");

document.getElementById("test").innerText="Hey Isha"

/*
1. <script> in the <head>
Browser stops building the page
Downloads the script
Executes it
Continues building the page
❗ This blocks the page, making the site load slower.
*/
/*
<script> at the end of <body>
Browser builds almost the whole page first
THEN downloads and executes the script
👍 Better performance
👍 Page is almost ready before JS loads
But slower and less efficient
*/
/*
<script async>
Script downloads while HTML is still loading
BUT script executes immediately after it finishes downloading, even if HTML is not fully built
👍 Fast loading
⚠️ Execution order is NOT guaranteed
⚠️ Good for ads, analytics, anything NOT dependent on the DOM
*/
/*
<script defer>
Script downloads while HTML loads
Script executes only after HTML is fully built
👍 Best for most cases
👍 DOM is fully ready before script runs
👍 Execution order is preserved
*/
