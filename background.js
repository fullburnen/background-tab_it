function get_menu_string() {
    try {
        browser.contextMenus.update( "background-tab_it-detect", { visible: true } );
        return "&Background-tab Link";
    }
    catch( e ) {
        return "Background-tab Link";
    }
}

var menu_string = get_menu_string();

browser.contextMenus.create({
    id: "background-tab_link",
    title: menu_string,
    contexts: [ "link" ],
});

browser.contextMenus.onClicked.addListener( async ( info, tab ) => {
    if ( info.menuItemId === "background-tab_link" ) {
		var [current_tab] = await browser.tabs.query( { active: true, lastFocusedWindow: true } );
        var new_tab = await browser.tabs.create({
            url: info.linkUrl,
            active: false
        });
		if ( browser.tabs.group ) {
			if ( current_tab.groupId !== browser.tabGroups.TAB_GROUP_ID_NONE ) {
				await browser.tabs.group( { groupId: current_tab.groupId, tabIds: [new_tab.id] } );
			}
			else {
				browser.tabs.ungroup( new_tab.id );
			}
		}
    }
});
