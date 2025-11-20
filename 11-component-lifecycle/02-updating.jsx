// 02. Updating
// componentDidUpdate()
// shouldComponentUpdate()
// getSnapshotBeforeUpdate()

import React from 'react';

class UserProfile extends React.Component {
  componentDidUpdate(prevProps, prevState) {
    // Runs after update
    if (prevProps.userId !== this.props.userId) {
      // Fetch new user when userId changes
      this.fetchUser(this.props.userId);
    }
  }
  
  shouldComponentUpdate(nextProps, nextState) {
    // Return false to prevent re-render
    return nextProps.userId !== this.props.userId ||
           nextState.user !== this.state.user;
  }
  
  getSnapshotBeforeUpdate(prevProps, prevState) {
    // Capture info before DOM updates
    if (prevProps.list.length < this.props.list.length) {
      const list = this.listRef.current;
      return list.scrollHeight - list.scrollTop;
    }
    return null;
  }
  
  componentDidUpdate(prevProps, prevState, snapshot) {
    // Use snapshot to restore scroll position
    if (snapshot !== null) {
      const list = this.listRef.current;
      list.scrollTop = list.scrollHeight - snapshot;
    }
  }
  
  fetchUser(userId) {
    // Fetch user logic
  }
}

export default UserProfile;

