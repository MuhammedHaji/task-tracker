import proptypes from 'prop-types'
const Header = ({ title }) => {
  return (
    <header className='header'>
        <h1>{title}</h1>
        <button className='btn'>Add</button>
    </header>
  )
}
// Header.defaultProps={
//   title: 'Task Tracker',
// }
Header.defaultProps={
  title: 'Task Tracker',
}
Header.propTypes={
  title: proptypes.string.isRequired,
}

// CSS in JS
// const headingStyle={
//   color: 'red',
//   backgroundColor: 'black',
// }
export default Header