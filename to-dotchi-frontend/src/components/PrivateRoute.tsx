import React, {Component} from "react";
import {Route, Redirect, RouteProps} from "react-router-dom";
import {auth} from "../firebaseConfig";
import {useAuth} from "./AuthContext";

/**
 * Wrapper around regular <Route> to protect access to certain pages
 *
 * It checks it certain user is authenticated to access.
 * - if user is authenticated, it renders specified page
 * - if user not authenticated, ir redirects to /login
 *
 * It waits for authentication check to be completed ('loading'), before making decision
 *
 * @param component: component to render if user authenticted
 * @param ...rest: any other props to pass to <Route>
 */
const PrivateRoute: React.FC<RouteProps & { component: React.FC }> = ({ component: Component, ...rest }) => {
    const { currentUser, loading } = useAuth(); //gets auth state from context

    //While auth state is still being checked, render nothing
    if (loading) return null;

    return (
        <Route
            {...rest}
            render={(props) =>
                currentUser ? <Component {...props} />  //if user authenticated, render target component
                    : <Redirect to="/login" /> // if not authenticated, redirect to login
            }
        />
    );
};
export default PrivateRoute;