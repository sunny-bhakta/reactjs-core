// 04. Switch Statements
// Multiple conditions
// Component switching

function StatusMessage({ status }) {
  const getMessage = () => {
    switch (status) {
      case 'loading':
        return <div>Loading...</div>;
      case 'success':
        return <div>Operation successful!</div>;
      case 'error':
        return <div>An error occurred</div>;
      default:
        return <div>Unknown status</div>;
    }
  };
  
  return <div>{getMessage()}</div>;
}

// Component switching
function Page({ page }) {
  switch (page) {
    case 'home':
      return <div>Home Page</div>;
    case 'about':
      return <div>About Page</div>;
    case 'contact':
      return <div>Contact Page</div>;
    default:
      return <div>Not Found</div>;
  }
}

export { StatusMessage, Page };

