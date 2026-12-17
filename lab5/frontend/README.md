# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

### UseState in React 

use state will return 2 things 
1-Variable,Function-the function can use to update the variable value.It is a function that is avalable in React and it takes default value of the variables
-Its is a package of the react package that will manage the page state means upadate on pages(HTML) of anything like buttons click, validation error , variable value change . It return 2 things 
i-> A varible
ii-> A function `const [isLogin,setLogin]=useState(false);` return bool value 

 `const [count,setCount]=useState(0);` ---->Number return
 `const [product,setProduct]=useState([]);`----> Array return 
 `const[error,setError]=useState();`
  `const[loading,setLoading]=useState();`

  ## Use Effect 
  It is the functio in the react package that will automatically execute sime code after page  load .it also contains the depencedency array that will tell hhow many time use effect will execute if it  is blank then it exectute only once.