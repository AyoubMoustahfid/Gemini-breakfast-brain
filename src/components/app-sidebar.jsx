// components/AppSidebar.jsx
import { SearchForm } from "@/components/search-form"
import { VersionSwitcher } from "@/components/version-switcher"
import {
    Sidebar,
    SidebarContent,
    SidebarGroup,
    SidebarGroupContent,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarRail,
} from "@/components/ui/sidebar"
import { Badge } from "@/components/ui/badge"
import { Link } from "react-router"
import { useDispatch, useSelector } from 'react-redux'
import { hideBadge } from "../store/favoritesSlice"

const data = {
    navMain: [
        {
            title: "Home",
            url: "/",
            isActive: true
        },
        {
            title: "Favorites",
            url: "/favorites",
        },
    ],
}

export function AppSidebar({ ...props }) {
    const dispatch = useDispatch()
    const { showNewRecipeBadge, badgeCount } = useSelector((state) => state.favorites)

    const handleFavoritesClick = () => {
        dispatch(hideBadge())
    }

    return (
        <Sidebar {...props}>
            <SidebarHeader>
                <VersionSwitcher />
                <SearchForm />
            </SidebarHeader>
            <SidebarContent>
                <SidebarGroup>
                    <SidebarGroupContent>
                        <SidebarMenu>
                            {data.navMain.map((item) => (
                                <SidebarMenuItem key={item.title}>
                                    <SidebarMenuButton
                                        asChild
                                        isActive={item.isActive}
                                    >
                                        <div className="relative w-fit">
                                            {item.url === "/favorites" ? (
                                                <Link 
                                                    to={item.url} 
                                                    onClick={handleFavoritesClick}
                                                    className="flex items-center"
                                                >
                                                    {item.title}
                                                </Link>
                                            ) : (
                                                <Link to={item.url}>{item.title}</Link>
                                            )}
                                            {item.url === "/favorites" && showNewRecipeBadge && (
                                                <Badge 
                                                    className='absolute top-1 right-2 h-5 min-w-5 rounded-full p-1 tabular-nums bg-red-600 font-bold'
                                                >
                                                    {badgeCount}
                                                </Badge> 
                                            )}
                                        </div>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            ))}
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
            </SidebarContent>
            <SidebarRail />
        </Sidebar>
    );
}