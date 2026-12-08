# A5
## Authors
Names: Bryan Dao

Emails: bryandd1@uci.edu

Note: the README template uses the word "app" to mean the "website" OR "mobile app" you build for this project.

## Project Basics
1. What framework(s) did you use?
Angular + Bootstrap


2. How can we run your app? Let us know any packages that need to be installed, what folder to start in, and either what file to open or what command(s) to run.
Angular/Bootstrap should be installed


3. How long, in hours, did it take you to complete this assignment?
~15-20 hours


4. What online resources did you consult when completing this assignment? List specific URLs, and cite example queries given to any AI tools.
https://getbootstrap.com/docs/4.0/components/card/
https://getbootstrap.com/docs/5.0/components/accordion/
"Transition functionality for background image JS"
"Bootstrap button/menus not opening or collapsing"


5. What classmates or other individuals did you consult as part of this assignment? What did you discuss?
N/A


## Requirements
### Overall
6. How many assignment points do you believe you completed (replace the *'s with your numbers)?

10/10
- 1/1 Styling
- 1/1 Re-used Component
- 1/1 Multiple pages
- 2/2 Interactivity
- 3/3 Advanced feature
- 1/2 Use of design/ accessibility principle (1 base + 1 bonus)
- 1/2 Overall compelling submission (1 base + 1 bonus)

### Part 1: Styling
7. In a couple of sentences, describe what **styling** you applied to your app to differentiate it from your framework's default components. Make sure to point out your colors, font, and other CSS property.
I had numerous stylistic choices implemented into the application to differentiate it from the default. The unique font used was FreeMono declared in my custom CSS sheet, with the general color scheme being a light tan/brown as I like the theme/design of the Animal Crossing sign. Other CSS properties I edited were the font weights, sizes, and backgrounds/foreground elements, which had transitions applied for movements/fluidity, in addition to the opacity being slightly lesser on the flat background color to allow the "gif" to slightly appear. Certain CSS from prior project (A1) were reused as part of the stylesheet here.


### Part 2: Basic features
In a couple of sentences each, describe your app's ...

8. re-usable components.
The reusable components are notably the navbar and footer, present on all pages. They are both standalone components that can be imported and pasted into all pages used, with the navbar providing formal navigation to the Home and Catalogue pages, along with another tab for the Encyclopedia Series lists. Meanwhile, the footer provides meta-information regarding the creation of the application.


9. pages.
The primary pages are the home page, catalogue page, amiibo page, and series page. The home page serves as the default pathway when the website is entered and is also a landing page with some preliminary information. The catalogue page serves as the primary functionality, with a search functionality to find amiibo with the user being able to enter certain criterias. The amiibo pages are based on the results of the catalogue, where pressing on an amiibo opens the page to view it's information regarding release dates, game series, games it's present in, etc. The series page is an aggregate of all amiibo sorted by game, with intentions of adding more aggregate sorting features.


10. interactive feature(s).
A search feature is used as the main interactive feature, including a result count and multiple category-selections. On the catalogue, the user can manually search for the amiibo they desire. After finding an amiibo, they can further interact to go to that amiibo's information page. 


### Part 3: Advanced feature
11. What advanced feature did your app implement? In **about a paragraph**, describe the feature, making sure to justify how it meaningfully impacts the user experience.
An API (AmiiboAPI) was used as the advanced feature for my application, fulfilling the use of an API. From the Amiibo API, it makes multiple calls to different endpoints regarding aggregate lists of amiibo, games, etc, requiring consecutive, parameterized calls to obtain the data to display to the user. It meaningfully impacts the user experience as the application should be used as a user-friendly way to view the currently existing amiibo that exist, in addition to additional information that a simple store page or look at the amiibo's box wouldn't provide. For example, the API specifically provides information for Amiibo game usage, which is critical knowledge to be able to use the amiibo to it's fullest. Additionally, this kind of information serves well when doing the converse and viewing the amiibo available for each game, where someone with a new game might want to see what kinds of amiibo they could use with it.


### Part 4: Design & accessibility
12. In about a paragraph, describe the design or accessibility principle that your app demonstrates, making sure to justify both **WHY that principle mattered** to prioritize for your app specifically, and HOW that principle is demonstrated in your app's functionality.
The design principle my app demonstrates is Responsiveness and a good visual look on multiple screen sizes. This principle matters because the primary audience for the app would likely want to view amiibo information either from their home (on PC), or at the store when they happen to stumble upon an amiibo they've never seen (on Mobile). Thus, the need for responsive design is clear. This principle is demonstrated in my app's functionality as it uses bootstrap breakpoints to alter the view depending on the screen size, and selectively chose UI elements that would both look good and provided a simple but informative display.

