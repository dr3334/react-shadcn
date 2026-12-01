<!-- generated-by: scripts/skill-docs.mjs -->

# 大文档标题索引

`references/` 里的整站文档快照（几百 KB）不要整份读取，也不会自动进上下文：
先在本文件里按标题查到行号，再用 `read_file` 的 `offset` / `limit` 读那一段；
或者直接在原文里 grep 标题，例如 `^#{1,3} popup`。

下表只列 h1 / h2；更细的 h3 在正文里 grep `^### `。

| 文档 | 行数 | 体积 | 标题数 |
| --- | --- | --- | --- |
| `core.md` | 8841 | 408 KB | 241 |
| `agents.md` | 1990 | 100 KB | 84 |

## `core.md`

来源 `https://ui-sdk.dev/docs/core.md`。

| 行 | 标题 |
| --- | --- |
| 5 | # Introduction |
| 14 | ## What it is |
| 20 | ## Let Me Show You |
| 38 | ## How It Fits Together |
| 46 | ## Why It Exists |
| 56 | ## Build Your First Component |
| 68 | # Build a Component |
| 78 | ## Install |
| 86 | ## Define a Primitive |
| 123 | ## Render It |
| 313 | ## Style the Component |
| 345 | ## Next |
| 361 | # Define a Primitive |
| 400 | ## Options |
| 464 | ## What a Part Shows |
| 488 | ## Parts That Come and Go |
| 518 | ## Events |
| 538 | ## Roles, Focus and Keys |
| 589 | ## Working with the Element |
| 626 | ## Reading Parts in the Api |
| 646 | ## What Agents Can Do |
| 656 | ## Naming |
| 664 | ## API Reference |
| 703 | ## Next |
| 708 | # Render a Primitive |
| 714 | ## Install the Adapter |
| 754 | ## Create the Parts |
| 843 | ## Pass Options |
| 902 | ## Read the State |
| 952 | ## Write Your Own Part |
| 956 | ## Render on the Server |
| 960 | ## Next |
| 965 | # Style a Component |
| 971 | ## Find the Part |
| 984 | ## Style Its State |
| 1059 | ## Pass Values as CSS Variables |
| 1077 | ## Parts That Come and Go |
| 1091 | ## In Your Framework |
| 1095 | ## Next |
| 1100 | # Compose Behaviors |
| 1106 | ## Start with Shared State |
| 1164 | ## Add a Star |
| 1189 | ## Put Five Stars in the Group |
| 1407 | ## Give the Group One Tab Stop |
| 1467 | ## Move with the Arrow Keys |
| 1507 | ## Check the Behavior |
| 1525 | ## Complete Primitive |
| 1620 | ## Keep Building |
| 1629 | # Handle Changes |
| 1635 | ## Control the State |
| 1941 | ## Changes |
| 1966 | ## What a Change Reports |
| 1989 | ## Reasons |
| 2018 | ## State a User Controls |
| 2029 | ## Events That Aren't State |
| 2047 | ## Commits |
| 2078 | ## Live State |
| 2106 | ## Attributes Kept Current |
| 2124 | ## Controllers |
| 2154 | ## Undo |
| 2191 | ## How People Are Working |
| 2206 | ## Changes from Elsewhere |
| 2216 | ## API Reference |
| 2246 | ## Next |
| 2251 | # Customize a Behavior |
| 2269 | ## Change a Rule |
| 2283 | ## Add a Key |
| 2321 | ## Take a Key Away |
| 2333 | ## Choose What a Move Does |
| 2348 | ## Extend a Behavior |
| 2407 | ## Other Behaviors |
| 2440 | ## Refuse a Change |
| 2534 | ## Handle an Event First |
| 2637 | ## Replace One Behavior |
| 2641 | ## Keep Building |
| 2648 | # Reference |
| 2656 | ## State and Parts |
| 2675 | ## Add an Interaction |
| 2706 | ## Use a Helper on Its Own |
| 2721 | # Text |
| 2729 | ## Find an Item by Typing |
| 2749 | ## What an Item Is Called |
| 2768 | ## Names with Spaces |
| 2788 | ## Rank What Someone Searches For |
| 2812 | ## Highlight What Matched |
| 2840 | ## The Page's Language |
| 2863 | ## Tags from Elsewhere |
| 2879 | ## Properly Handle Input Method Editors |
| 2914 | ## Bring Back Earlier Messages |
| 2969 | ## API Reference |
| 2984 | # Numbers |
| 2992 | ## Bounds and Steps |
| 3024 | ## Keys |
| 3049 | ## Positions and Scales |
| 3081 | ## Scrubbing |
| 3134 | ## Formatting |
| 3167 | ## Typing a Number |
| 3185 | ## API Reference |
| 3200 | # Dates |
| 3208 | ## Dates as Strings |
| 3238 | ## Arithmetic |
| 3293 | ## Month Grids |
| 3323 | ## Names and Labels |
| 3382 | ## Typing a Date |
| 3423 | ## API Reference |
| 3438 | # Colors |
| 3446 | ## Colors as Data |
| 3476 | ## Converting |
| 3494 | ## Writing CSS |
| 3518 | ## Gamut |
| 3538 | ## Mixing |
| 3570 | ## Comparing |
| 3599 | # Images |
| 3605 | ## Crop an Image |
| 3620 | ## Turn and Flip |
| 3639 | ## The File |
| 3664 | # Storage |
| 3672 | ## Choose a Storage |
| 3684 | ## Keep a Value |
| 3703 | ## When Storage Is Unavailable |
| 3725 | ## Follow Changes |
| 3746 | ## Read a Cookie on the Server |
| 3768 | ## Show a Value Before Hydration |
| 3792 | ## API Reference |
| 3815 | # Platform |
| 3823 | ## Announcements |
| 3840 | ## Urgent Announcements |
| 3862 | ## Direction |
| 3879 | ## Shortcuts |
| 3917 | ## Layers and Positioning |
| 3921 | ## API Reference |
| 3933 | # Mobile |
| 3941 | ## The Viewport |
| 3995 | ## The On-Screen Keyboard |
| 4013 | ## The Right Keyboard |
| 4017 | ## Touch and Mouse |
| 4122 | ## API Reference |
| 4132 | # All Behaviors |
| 4140 | ## Focus and Keys |
| 4154 | ## Text |
| 4176 | ## Selection |
| 4188 | ## Drag and Drop |
| 4205 | ## Dragging and Resizing |
| 4223 | ## Lists |
| 4233 | ## Trees |
| 4244 | ## Transitions and Gestures |
| 4267 | ## Popups and Layers |
| 4290 | ## Preferences |
| 4309 | ## Canvas |
| 4317 | ## Platform |
| 4335 | ## Changes and History |
| 4357 | ## Building Blocks |
| 4371 | ## Agents |
| 4391 | ## Values and Testing |
| 4396 | # Focus and Keys |
| 4404 | ## Roving Focus |
| 4529 | ## Spatial Focus |
| 4579 | ## Typeahead |
| 4614 | ## Focus Recovery |
| 4644 | ## Focus That Follows a Move |
| 4660 | ## Grids |
| 4758 | ## Input Hints |
| 4785 | ## API Reference |
| 4812 | # Selection |
| 4820 | ## Selecting Items |
| 4937 | ## Rectangle Selection |
| 4992 | ## Ranges of Cells |
| 5093 | ## API Reference |
| 5123 | # Drag and Drop |
| 5131 | ## Pointer Drags |
| 5213 | ## Reordering |
| 5336 | ## Reordering a Tree |
| 5377 | ## Moving Between Lists |
| 5415 | ## Dragging a Copy |
| 5429 | ## Scrolling While Dragging |
| 5446 | ## Keeping Focus and the Draft |
| 5450 | ## API Reference |
| 5501 | # Dragging and Resizing |
| 5509 | ## Moving in Two Dimensions |
| 5594 | ## Resizing Boxes |
| 5669 | ## Swiping Rows Aside |
| 5739 | ## Pressing and Holding |
| 5792 | ## Two-Dimensional Values |
| 5844 | ## Ranges on Tracks |
| 5928 | ## Previews |
| 6008 | ## API Reference |
| 6097 | # Lists |
| 6105 | ## Options You Search |
| 6194 | ## Long Lists |
| 6417 | ## Logs That Follow Their End |
| 6462 | ## Wheels You Scroll to Pick From |
| 6606 | ## Editing in Place |
| 6667 | # Trees |
| 6675 | ## A Tree's Shape |
| 6775 | ## Checkboxes |
| 6836 | ## Nested Parts |
| 6856 | # Transitions and Gestures |
| 6866 | ## Panels and Presence |
| 6994 | ## Gestures |
| 7065 | # Popups and Layers |
| 7073 | ## Make Your Own |
| 7207 | ## Compose Ours |
| 7245 | ## Open from Code |
| 7292 | ## Placing a Popup |
| 7356 | ## Layers of Your Own |
| 7423 | ## Types and the Top Layer |
| 7434 | # Preferences |
| 7442 | ## Create a Preference |
| 7495 | ## Remember the Choice |
| 7664 | ## Apply Preferences |
| 7856 | ## Use in a Primitive |
| 7875 | ## Choose a Color Scheme |
| 7939 | ## Style by Preferences |
| 8071 | ## Server Rendering |
| 8143 | ## API Reference |
| 8179 | # Canvas |
| 8187 | ## Panning and Zooming |
| 8324 | ## Connections |
| 8394 | ## Accessibility |
| 8400 | ## API Reference |
| 8419 | # Observe |
| 8427 | ## Listen for Changes |
| 8449 | ## Read a Change |
| 8467 | ## Watch Part of a Page |
| 8481 | ## Wait for an Interaction to Finish |
| 8495 | ## Keep the Source After an Await |
| 8513 | ## Find the Element |
| 8530 | # Testing |
| 8538 | ## Check a Pattern |
| 8558 | ## Mount a Primitive |
| 8594 | ## Typing, Hovering and Announcements |
| 8630 | ## The Server's HTML |
| 8650 | ## Both Directions |
| 8666 | ## Reading Parts |
| 8689 | ## Picking the Platform |
| 8706 | ## Testing in a Framework |
| 8736 | # Get Started |
| 8744 | ## Quick Start |
| 8815 | ## Find a Component |
| 8826 | ## Build Your Own |
| 8833 | ## Work with Agents |

## `agents.md`

来源 `https://ui-sdk.dev/docs/agents.md`。

| 行 | 标题 |
| --- | --- |
| 5 | # Built for Agents |
| 9 | ## Agents Build Components |
| 44 | ## Agents Use Your Components |
| 80 | ## Benchmark |
| 139 | ## Where to Start |
| 145 | # Build with an Agent |
| 151 | ## Give It the Docs |
| 226 | ## Add the Skill |
| 236 | ## Describe the Interaction |
| 314 | ## Start Small |
| 332 | ## Check the Result |
| 350 | # Skills |
| 356 | ## Install the Skill |
| 366 | ## Use the Skill |
| 378 | ## Report a Bug |
| 385 | # Get Started |
| 395 | ## Create the Bridge |
| 420 | ## Add a Component |
| 437 | ## Read the Page |
| 465 | ## Change a Value |
| 483 | ## Find List Items |
| 499 | ## Connect the Tools |
| 513 | ## Your Own Components |
| 519 | ## Next Steps |
| 529 | # Guide |
| 535 | ## Create a Vite App |
| 548 | ## Add a Select |
| 675 | ## Initialize the Agent |
| 715 | ## Read It from the Console |
| 737 | ## Change the Selection |
| 759 | ## Register the WebMCP Tools |
| 785 | ## Open the App in ChatGPT |
| 824 | ## If the Tools Don't Appear |
| 836 | ## Keep Going |
| 841 | # The Agent Key |
| 851 | ## Try It |
| 855 | ## Add the Agent Key |
| 914 | ## Choose What an Agent Calls |
| 924 | ## Without the Key |
| 954 | ## Arguments |
| 1015 | ## Lists |
| 1039 | ## Content Behind Items |
| 1053 | ## Show It When It Matters |
| 1061 | ## Secret Values |
| 1071 | ## In ui-sdk's Components |
| 1085 | ## API Reference |
| 1099 | # Permissions |
| 1107 | ## Choose the Actions |
| 1126 | ## Ask First |
| 1148 | ## Mark What Needs a Person |
| 1186 | ## Keep Parts of the Page from the Agent |
| 1212 | ## Cancel a Value Change |
| 1232 | ## What `allow` Covers |
| 1241 | # Observe Changes |
| 1249 | ## Collect Changes |
| 1276 | ## Read a Change |
| 1299 | ## When Changes Arrive |
| 1305 | ## Stop Listening |
| 1316 | # History and Undo |
| 1326 | ## Start Recording |
| 1350 | ## Read the History |
| 1366 | ## Step Back and Forward |
| 1383 | ## Undo the Agent's Changes |
| 1417 | ## Keep Interactions Together |
| 1429 | ## Try a Suggestion |
| 1458 | # Run the Model on Your Server |
| 1466 | ## Declare the Tools on the Server |
| 1496 | ## Run the Calls in the Browser |
| 1544 | ## Refs Between Calls |
| 1548 | ## Stopping a Turn |
| 1612 | ## Next Steps |
| 1619 | # WebMCP |
| 1627 | ## Register the Tools |
| 1646 | ## Remove the Tools |
| 1656 | ## Tool Annotations |
| 1665 | # Reference |
| 1673 | ## createAgent(options?) |
| 1696 | ## snapshot() |
| 1732 | ## act(\{ steps \}) |
| 1875 | ## query(\{ text?, within?, kind?, closed?, from? \}) |
| 1909 | ## subscribe(listener) |
| 1932 | ## agentTools |
| 1944 | ## registerTools(agent, \{ allow \}) |
| 1958 | ## Custom Primitives |
