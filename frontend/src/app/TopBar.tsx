import './topbar.css'

export default function TopBar() {
    return (
        <div className="topbar">
            <div className="topbar-left">
                <input type="text" placeholder="Search guest, room, folio..."/>
            </div>
            <div className="topbar-actions">
                <button type="button" className="btn ghost">Open Room Grid</button>
                <button type="button" className="btn secondary">New Walk-In Sale</button>
            </div>
        </div>
    )
}