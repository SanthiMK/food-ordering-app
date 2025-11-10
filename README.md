#React APP

#Parcel
-Creates dev build
-Creates locale server 
-HMR(Hot Module Replacement)
-Parcel uses file watching algorithm written in c++
-Parcel uses caching to give faster builds experience
-Parcel will make image optimization
-Minification on production build
-Bundling
-Compressing
-Consistent Hashing(need to read)
-Code Splitting
-Differential bundling - to Support older browsers and different browswers(IE, Firefox, chrome),
-Diagnostic,
-Error Handling
-HTTPs
-Tree Shaking Algorithm(Remove Unused code)
-Different build for dev andproduction
-parcel.com(for more info)

#browsersList
will tell what all browesers and version your app should support
browsers list query configuration



//React.createElement ===> Object ===> HTMLElement(Renderer)
// const TitleComponent = () => (
//     <h1>Title</h1>

//babel is used to convert jsx to react.createElement
//JSX is faster than React.createElement because jsx is converted to react.createElement during build time
//whereas React.createElement is converted during runtime
//JSX makes it easier to write and understand the code
//Read babel documentation for more info
//Read more about compiler syntax design
//How to write image, <a>, input in jsx(HW)
//const reactElement = <span>injecting span here</span>
// React Eleemnt
// const jsxHeading= (<h1 id="header" className="heading" tabIndex="1">
//     Hello from JSX
//     {reactElement}
//     </h1>);

// const sum = 10000

//React Functional Component
// const HeaderComponent = () =>(
//     <div>
//         <TitleComponent/>
//         {TitleComponent()}
//         <TitleComponent></TitleComponent>
//         {jsxHeading}
//         <h2>{console.log(sum)}</h2>
//         <h1>Hello from HeaderComponent</h1>
//     </div>
// )

//component structure
// Header
// -- Logo
// -- Nav Items
//Body
// -- Search
//-- restarunt container
// -- restarunt card
// -----image, name , rating, cusine
//Footer
//--copyright
//--links
//--address
//--contact

//React file structure documentation 


===> Anything we can do with react can be achived with other framework, why react?

React makes coding experience fast and optimizes web page very fast.

===>CDn links is not good/preferred way to include any library because it will make network call to get react which is costly

===> We will avoid making network call to get react by keeping react in node modules using npm  library

===> its easy to maintain all packages and updates, each time react version changes we can update in package

===> We have to remove main property in package.json file while creating production build using parcel in react application

===> npm start and npm run start both are same

===> React element is basically not an html element

===> we create react elemt using react.createElement(tag, attributes, child/content)

===> when we render react element into the dom then it become html element

===> What is bundler, what is npm, what is nodemodules,
what is package and lock.json

==> Webpack, parcel, weat are called bundler

===> ^ is minor version , tild is major version

===> what is the difference between package/ lock.json

the difference is package.lock.json keeps the record of exact version of dependency which is installed

shash is present in package-lock.json is because to keep track of dependency version

==> jsx is notvalid javascript becaus js engine will not understand jsx

==> JS engine will understand ecma script(es6)

==> jsx will be transpiled(converted) before it reaches to the js engine. so that browser can understand

==> Bundlers will transpil the jsx code(parcel will give responsibility to babel to convert jsx ).so that react can understand jsx


===> There are two types of components

	1. class based components(old approach)
	2. Functional components(new approach)

1. what is react functional component?
==> React functional component is just a normal javascript function

==> functional component name should start with capital letter 

==> React functional component is normal javascript function which return some jsx element

==> A function that return jsx code is function component

==> function which is returning react element

==> Babel identifies functional component  with (<>)

==>Component composition==composing two components in to one is called component composition

==> We can write any javascript inside curly braces ofside react functional component

===> We can inject any javascript code inside jsx

===> We can render react element inside functional component  / functional component inside react element

===> JSX will take care of injection attacks. it will sanitize the data and pass it to babel

===> JSX will prevent cross site attacks


Functional Components

==>What are props in functional component

Pros are short form of properties. we can pass data to the components using porps

In react world we call its as passing props to the component

===> config driven UI(Frontend system design)

config driven UI means UI is driven by config. config is nothing but a data

Props are nothing but just passing arguments to the function

==> We need to give the key to functional component inside loop(map, foreach, etc)

==> we need key to represent each component uniquely for rendering

==> If key is not defined in loop then react will not understand which card is new and it will rerender all the components this will cause performance issue

===> Never use index as key inside loops--> this might change the order of item and this will eventually lead to performance issue

===> not using is keys (not acceptable) <<<< indes as key <<<< unique is(best practice)


====React hooks===
We should not keep all the components in one file as that will increase lines of code

We need to structure the files and folder structure

We can create react files using three extensions

1. JS
2. JSX
3. TSX

Best practice is to use js or jsx

In the industry all the project owners have their own way to structure

Its best to follow plain convection and keep it simple


==>there are two ways to import/export 

1. default import/export
2. named import/export

one way to export data is default exports

==> we can have only one default export in a file

===> named export is simply adding export key word before const

===> while importing named we have to keep constant names inside curly braces

==> if we need to export/import only one const/component etc we can use default export

==> If we want to export/import multiple const/component etc we can use named export/import


#====Hooks in React===
React comes in picture if we want to keep our UI and data  layers tied together and consistent

==> it can do faster DOM manupilation


==> To Create a state variable in react we use hooks

==> Hook is just normal javascript utility function which is given by react and developed by meta developpers

==> There are two hooks in react

1. useState()-->use to create state variable --> state variable will maintain the state of variable

when we write useState()==> it will give state in array which will have two properties one is variable which will store data and another is update function. 

e.g const [item, setItem] = useState([]) []==> default data

setItem is used to update the state variable

When ever state variable changes react will rerender the component

2. useEffect()


===> React is in sync with ui and data layer and make DOM operation fast to refresh the page which makes react application

===> the logic of updating the UI is called rerendering 

Virtual DOM, Reconciliation, React Fiber, Diff Alogorithm


Reconciliation(React Fiber) also known as React Fiber ==> react16 version


Virtual DOM is representation of actual DOM
<div>
	<div>
		<div>======> Actual DOM
		</div>
	</div>
</div>

React virtual DOM is basically a normal javascript object


Diff algorithm basically finds the difference between two virtual DOMS

React16 version new alogorithm came in which is call React Fiber(Reconciliation). this will just finds out the difference between old virtual DOM and new virtual DOM and update the UI Layer this is the why react rerendering is fast

Finding out difference between two HTML is difficult that why recat is maintaing each virtual DOM as object and find the difference between two object then update the UI. this is why everything is fast in react

Why recat is Fast?

React is doing efficeint DOM manupilation and it has a virtual DOM. by using virtual DOM react is finding the difference between two virtual dom and updating the UI

Virtual DOM has become popular concept after react has came in.

Everytime state variable changes ui will rerender to update the UI


Reconciliation(React Fiber)


The main goalof react fiber is to increase the suitability of areas like animation, layout and gestures.

the headline feature is incremental rendering.==> the ability to split rendering work into chunks and spread it over multiple frames

Another key feature in react fiber is ability to pause, abort or reuse work as new update comes in. 

the ability to assign priority to different types of updates and new concurrency primitives.

Reconciliation will start when we call reactDom.render() or setUpdate()

By the end of the reconciliation, React knows the resulting DOM tree, and a renderer like react-dom or react-native applies the minimal set of changes necessary to update the DOM nodes (or the platform-specific views in case of React Native).

If some parts of your component is large for react to visit you can telll react to skip refining and diffing certain parts of the tree if there are no changes in the properties

====Monolith Architecture===

Monolith Architecture is having everything in single repo (BE service, UI service, Auth service etc)


===Microsevice Architecture===

We have different service for different job. this is known as seperation of concern with single responsible principle

e.g (BE service, UI Service, Auth service etc) All these services needs to interact with each other

UI needs to talk to backend to fetch the data
BE needs to talk to DB to fetch the data etc..

How Microservice are deployed?

All microservices can be deployed into different ports.

We can write microservices in any language/framework like UI (React), BE(Java) , DB (Python)

How React application can explore or connect with backend application?

1. Webapp Loads===>Api==>Render
		500ms
			=
			=
			=
		In this scenarionPage will wait for 500ms and render the UI---poor ui

2. WebApp Loads===>Render==> Api==> Re render---this is better approch though we are rendering two time react renders it very fast with render mechanisum

To acheive 2nd approch  we need to use another hook is called UseEffects

hook is nothing but a simple javascript function

Useffect is just like a normal function with two arguments

argument1 ==> callback function 
argument2 ==> Dependency array([])


useEffect(() => {console.log('Useeffets called')}, [])

when will this useeffects callback function will be called?

useeffects call back fucnction will be called after the component renders.

Once component renders complete it will call the callback function of use effects.

Will get data from API using fetch method which is given by JS engine. not using any http request.

CORS will come because browsers will block access from one origin to another origin==> enable browser extension called ALLOW CORS in crome browser to access any API from any where

Its not good user experience to show the loader in the UI. we need to show the dummy page that is nothing but Shimmer UI

If we are building UI APP its recommended to use Shimmer UI to make better user experience.

Conditional Rendering is nothing but rendering on basis of conditiona is known as conditional rendering.


Javascript variables will not update the UI in react even though they are updated in code. we always have to create state variables using useState.

Why javascript variables will not update the UI in  react? why we have to create variable using useState?
React will use local state variable to rerender the UI thats why we need to create state variables to update the UI

We can't directly modify state variables we always have to use set methods

If we just create javascript variable react can't keep track when to update/render/refresh UI when javascript variable is updated

If we use state then react will track the varable updates using set methods and rerender the UI when ever we set data to state variable.

When ever we set state variable react will rerender complete component. not just updateing the state variable . but in rerender propcess reat will not initialize state variable with default value, it will compare older virtual DOM with newer virtual DOM and run the diff alogorithm and compare older component object with new component and set the updated value to state variable and update only diff variable element/data.

React will rerender the component for every update of state variable.

Whenever there is a change in state variable, react wil trigger reconciliation cycle to render the component again

React doea the efficient rendering and effient dom manipulation.

===React routes===

useEffect ===> UseEffect calls on each and every render of react component.

useEffect will take two arguments

useEffect(()=>{

}, [])

if we give dependency array useEffect will be called only once on initial render.

If we remove dependency array then useEffect will be called on each render cycle.

if we add some data as dependency then useEffect will be called on change of dependency

we will have return statement side useEffect() which will trigger when component is unMount

useEffect(()=>{
code to execute
return ()=> {
we need to do clean up activity
}
}, [])

Infunctional component first will call render===>useEffect===>useEffect return

Never create state variable outside the component.

useState is used to create local state variable inside functional component.

Never create useState inside if/else condition, function, for loop. this will create inconsistency in your program

State variables are ment to be created inside functional component on higher level.

always create state variable inside component on top of everything.

We will use react-router-dom library to create routers in react

to create routes basically we use createBrowserRoutes method which will take the list of routes

Once routes are created we need to render the routers in root using RouteProvider and passing routes as properties

React Router DOM gives us an access to important hook calle useRouteError

useRoueError() will return the information about the error like(Status, statusText, error message etc..)

chidrenRoute: will can add children property inside route.

Never use anchor(<a>) tag in react to navigate to new page because it will reload the full page.

In react router dom we can navigate to new page without reloading the fullpage using LINK

In react router dom LINK is similar to <a> but Link will tahe to attribute to give the path similar to href attribute of anchor tag

React route dom LINK will just refreshes the component while navigating

There are two types of routing in web application

1.client side routing--> we are not making any network call to get the content or page. app will have all the content and when it rquires it will laod the content.
2.server side routing--> server side routing means browsers sends request to server(network call) and fetch the html page(about.html, contact.html etc) render the content and reloads full page

In react and react router dom we are implimenting client side routing.

Link is a wrapper around anchor tag internally it will use <a>.

React router dom will keep track of link and update the dom with out refreshing complete page.

====Calss Based Component===

Class based component is a normal javascript class.

We need to extend class based components using React.Component

Class based components will have render method which returns jsx

In class component we will receive props in constructor.

Its mandatory to use super method by sending props as argument inside constructor in class based components 

We can access props in jsx using 'this' keyword.

===Hooks in class component===

state will create in class component when ever we create an instance

we used to create state in class component using 'this.state'

state is a reserved word in class components. we will create multiple variables inside state 

this.state = {
	count: 0,
	count1: 3
}

In functional component we will create mutiple state variable using useState but behind the scene react will create single object with all the local variable which we created using useState.

Never update state variables directly use setState method to update state variable of class components.

setState({propname: value});

when ever we use setState and send arguments it will update only those properies and not update the properties which we are not sent in setState

===React class based component lifecycle===

Lifecycle is nothing but how component is loading / mounted on to the web page.

When class based component loads first constructor is called then the render is called

=======Class based component lifecycle hook======

Class based component lifecyle hook first executes the constructor and then start execute render method once component is render then componentDidMount() will be executed

for example if we have any children component inside parent then parent component componentDidMount method will be called after child component is rendered and child componentDidMount method executed

we need to make API calls inside componentDidMount method, once component constructure is initialized  and component is rendered completely


Once render() is called then react will update the DOM then the componentDidMount is called.

React lifecycle will have two phases 

1.Render Phase
2.Commit Phase


when we have multiple child components in parent component react lfecycle will render like below

Parent Component constructor
Parent Component Render
	--Child1 constructor========>
	--Child1 Render=============>
									this is called Render Phase
	--Child2 constructor========>
	--Child2 Render=============>

	--Child1 ComponentDidMount======>this is called Commit phase
	--Child2 ComponentDidMount======>
Parent ComponentDidMount

React will batch render phase for all children and then it will run commit phase

Render phase is not expensive, but commit phase(DOM manupilation) is expensive due to this react will batch render phase separate and commit phase separate

React is optimising the performance because commit phase at a time recat will run reconciliation and run the diff algorithm and update the DOM at a time for all child components inside parents

In class based components we can make componentDidMount() async

/****
*
*
* Mounting cycle
*   Constructor is called
*   Render will call with default data
*   Component Did Mount
*       Api call and fetch Data
*       will setData to state using setSate(data)
*
*
* Update
* setState(data)===>when we constructor(props) or setUpdate or forceUpdate class component will rerender the camponent
* Render will call with updated data==Reconciliation alogorithm
* ComponentDidUpdate() will call
*
*
* Unmount
* componentWillUnmount() ==> will call just before destroy the component
*
*
*/


Never compare class component lifecycle with functional component.

componentDidMount and useEffect both are not same just because we are calling API's inside these two methods.

When we use useEffect we will put dependency array or not 

if we put dependency array useEffect will call when ever dependency array is update

But in class base component we don't have dependency array

first componentDidMount will call once initial render is over

componentDidUpdate will call on each update of setState with two arguments i.e (prevProp, prevState) then we will compare previous state with this.state and if condition matches do something like call api or execute some code

but when we use useEffect and dependency array useEffect will automatically execute if any dependency variable changes.

if we want to execute different api or logic on change of different state variable we can create multiple useEffescts with dependency variable

Same this in class based compnent we will be achieving with multiple if condition inside componentDidUpdate method by comparing prevState and currentState

==what can we do in componentWillUnmount method in class based components===

what kind of clean up we can do

component unmount will call when we are leaving the 

If our application is not single page application its very important to clear intervals, setTimeout,  unsubscript etc..

other wise it wil double the interval or open new subscription


Why is it mandatory to have super() in class based component?

Its mandatory to have super in classbased component because by writing super(prop) your allowing parent component(React.component) to performs its necessary initalization and allow component to function properly.

https://namastedev.com/blog/why-we-write-superprops-in-react-class-based-component-2/

Why cany we directly use async function inside useEffect?

==>When working with react its essential to use useEffect toperform manage data, subscription or fetch.
==>When we try to pass async method inside useEffect we get error like

Argument of type '() => Promise<void>' is not assignable to parameter of type 'EffectCallback'.

The function passed to useEffect execute two main purpose

1. Effect Execution: This function runs after render phase and allow to execute side effects like fetching api data, manipulate data , subscribe for data
2. Cleanup: If the effect requires cleanup something like clearTimeout, clearInterval before component unmount or on change of dependency

When we write function as async it always return promises as it comes from javascript.

React useEffect is not compatable with async because it always return promise. which is not compatible with the expected return type of void or a cleanup function.



=======SINGLE RESPONSIBILITY PRINCIPLE==========

What is single responsibility principle means?

Single responsibility principle means when we have a class, function or any identity that should have a single repsonsibility


In our project each component is a function according to SRP principle each component should have only one responsibility.

What is modularity?

Modularity means you breakdown your code into different components.

Distributing your code into smaller pieces and keeping it moduler will keep your code clean and maintainable and testable

When we follow  single responsibilty principle your code will be reusable, managable, testable.

Single responsibity principle will keep your code as light as possible


============Custom Hooks=========

Hooks are normal  javascript function which are given by  react.

They are kind of utility function wwhich we will extract into abstract


Creating custom hook is not madatory. but creating custom hook will make code modular, reusable and maintainable

Always create custom hooks in util and and create separate file for each hook and start with small charecters 'use'

We can create custom Hook in separate file to fetch api data or any business logic


create custom hooks for below and publish through npm 
useLocalStorage

useSessionStorage

Its always recomended to create hook with 'use' prefix, but its not mandatory.

============How to make large scale app performant====

Your JS file(main, index) size increases by how many components we create in application even after bundling.

If we don't care about optimising file size then app will take lot of time to load the web application.

when your developing a large scale application you have to break your app into smaller pieces.

Suppose if we have 1000 components we don't need 1000 components loading into your webapp. if we do that it will become heavy for browser

If we bundle all 1000 components in to single file using bundler file size will increase.

We can resolve above two issues by creating small multiple bundlers.this approch is called chunking, dynamic bundling, lazy loading, code splitting.

We need to use the logical approch and design the application to create the chuncking or code splitting.

we need to logically distribute my application

to acheive this we will use lazy loading which is given byreact.

lazy(()=>import("./component/about"));

we use suspense keyword to hablde the time gap between js bundle and react using Suspense component which is provided by react

React will suspend the page if js bundle is not ready by the time of react render to handle using react is providing suspense keyword

<Suspense fallback={<h1>Loading...</h1>}><About/></Suspense>


===========Various ways to write CSS in React App==============

1. adding all css inside onefile that is nothing but index.css this is easier and basic way of adding css 
2. Adding SCSS, SASS==> writing css with advanced feature is called scss, sass

Keeping all css/SASS/SCSS in single file is not recomended way

Another way to add css is styled components which we can choose for your react app

reference===>styledcomponents.com

Another way is using librarieslike Material UI, Bootstrap, Chakra UI, ant design etc..


=======Tailwind CSS==========
Tailwind css is a generic css framework it work with React, Angular, Vue.js, normal html css etc

Tailwind CSS uses postCSS. 

PostCSS===> Postcss will transform css along with javascript

We need to tell postcss that we are using tailwind by creating `.postcssrc` file on projet

cons: only disadvantage is all code will become less redable and ugly.

pros: apart from this tailwind will make development faster.

Tailwind is very light weight becaus we import and use what is required and bundle size will be light weigth it will not be heavy.

Lets say we user one class 10 times tailwind will inport that class only once.

ALl other css framework will dump all the css into browser.

Using tailwind all developers will be in sync and can avoid creating duplicate classes.

Tailwind is having media queries which we can impliment directly in html some thing lie

sm: 'style', lg:'style'

we can give the css on the fly without creating classes

==============Higher Order Component=======

Higher order component is a function that takes the component and returns the component

It acts like a enhancer it takes the component and enhances the component and return enhanced component.


=======LIFTING THE STATE UP & controlled and uncontrolled component===========

If you want to share state between two component we need to remove the state from two components and move it to nearest common parent component is called lifting state up

controlled component is nothing but component which is controlled by its parent component.

uncontrolled component is nothing but it controls its own state.


==========React Context=========
React context is the place where we can key data which can be accessed globally. e.g (loged in use details, theme details, session details, etc)

useContext==> we use useContext to make data available in all the components where ever we provided

we use <UserContext.Provider>wrap component where we need to access context data</UserContext.Provider>
<UserContext.Consumer> is used in class based component to consume the context {(data)=>{data.name}}</UserContext.Consumer>

In functional component we can directly access using hook call useContext(UserContext);


=========REDUX==============\

When we use REDUX we will not needing the useCOntext


what is the difference beween  redux and useContext

Redux is not from react its a third party library from state management

but useCOntext is provided in react

we can just use useContextif we are doing small appplication. as redux is not requied for small appliction,

we can even use useCOntext for bugger application.

REDUX is not mandatory in react application until app is very huge, managing lot of data like reading , update, create

REDUX works in data layer of our applictaion to keep UI and data in sync

There are many other libraries which provide statemanagement other than redux i.e ZUSTAND

ZUSTAND is very light weight library used by many apps

REDUX offers two things

1. REDUX Toolkit(RTK);
2. REACT REDUx which will act as bridge between react and redux


What is reduc store?

Redux store is kind of big javascript object where we can keep lot of kept in central global place

Can we store verybig object in REDUX? is it good practice?

Yes it absolutely good practice. because in redux we have something called slices which will not make reducx store not to becomde big object

to keep data separate we make logical partitions, this logical partitions are called slices.

e.g cart slice, theme slice, us3er slice


when we click on button it will dispatch an action

1. Dispatch ===> will dispatch action

2. Action ===> Action will call reducer funcion

3. Reducer===> Reducer will update the slice of store.

4. Selector===> selector is used to read data from store this is called subscrition to the store.


# REDUX Toolkit
1. install redux library

	1. redux js toolkit (@reduxjs/toolkit)
	2. react-redux (@reactredux)

2. Build Store
3. Connect to Store to app
4. Slice(Cart Slice)
5. Dispatch (Action) --Reducer--update store
6. Selection to subscribe to store.

selector is a hook in react
 useSelector hook is coming from react reducx library

in app store will will have property name reducer: which will have multiple slices

in slice we will have property name called reducers : which will have multiple actions.

we will export reducer from slice and export actions.

In older evrsion of redux which is vanilla REDUX we are not allowing to mutate state and always create a copy of state and update and return

But in new version redux toolkit we haev to mutate state and no need to return.

Immer is a new library which takes care of creating new state and return internally for redux toolkit which is new version.

REDUX creates proxy object which we can't see completly. we need to use current(state) which will show proper data

if we do just state = [] inside function redux will not clear the state it will jusr clear local variable

if we do state.items.length = 0 redux will change the actual state.

REDUX toolkit says either mutate the state or return state with empty value.

REDUX DEVTOOL  is very helpfull in debugging while developping REDUX store in any app

RTK query// TODO need to read


Middle layers==> if we want to make API calls and keep in REDUX store they used to use MIDDLE Layers, THUNGS

Try to impliment API call response to store in redux 

=========TESTING==============


Testing is very important to make sure everything is working

there are two types of testing

1. Manual testing ==> testing by dev
2. write code to test app ==> writing code which will test our application.

what are different types of testing that developer can do it in react application?

there are 3 types of testing can do with code

1. Unit testing===> test your react components in isolation(test one specific component)==> we are going to use library called REACT TESTING LIBRARY
2. Integration testing===> Testing the integration of component (multiple component they are talking to each other and we need to test these flow is called integrated testing) 
3. End to end testing(e2e)==> Testing the complete app start from User landing to the page and till user leave (Cypress, selinium)

If we create our app using create react app command, react testing library will de added to setup by default.

Internally React testing library is using JEST to write testcases

Settingup testing in our app

Install React Testing library
Install Jest
Installed babel dependencies 
configure babel (babel.config.json)
configure parcel config file(.parcelrc) to disable default babel transpilation
configure jest:==> creating jest config file== npm init jest/@latest

JS DOM==> when we run the test cased there is no server running, test cases need runtime to run the test cases

JS DOM is like a browser it will give all the features like browser

install jest-environment-jsdom library
install @babel/preset-react==> this is used to convert jsx into proper HTML.
install @testing-library/jest-dom
import "@testing-library/jest-dom" in your component


__ are called dunder