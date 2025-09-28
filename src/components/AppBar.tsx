import { IconButton, Toolbar } from '@mui/material';
import { default as MUIAppBar } from '@mui/material/AppBar';
import MenuIcon from '@mui/icons-material/Menu';

// todo: create own appbar
export default function AppBar() {
    return (
        <MUIAppBar position="static">
            <Toolbar>
                <IconButton size='large' edge='start'>
                    <MenuIcon></MenuIcon>
                </IconButton>
            </Toolbar>
        </MUIAppBar>
    )
}