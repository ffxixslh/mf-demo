import ReactButton from "remoteReact/Button";
import ReactUserInfo from "remoteReact/UserInfo";
import {
	Button as VueButton,
	UserInfo as VueUserInfo,
} from "remoteVue/components";
import ReactComponentWrapper from "./components/ReactComponentWrapper.tsx";
import VueComponentWrapper from "./components/VueComponentWrapper.tsx";

import "./App.css";

const App = () => {
	return (
		<div className="content">
			<h1>Host</h1>
			<div className="app">
				<section className="section">
					<div>
						<div>ReactButton</div>
						<div>
							<ReactButton />
						</div>
					</div>

					<div>
						<div>ReactUserInfo: object</div>
						<ReactComponentWrapper
							component={ReactUserInfo}
							id={"react-user-info-object"}
						/>
					</div>

					<div>
						<div>ReactUserInfo: path</div>
						<ReactComponentWrapper
							component={"remoteReact/UserInfo"}
							id={"react-user-info-path"}
						/>
					</div>
				</section>

				<section className="section">
					<div>
						<div>VueButton</div>
						<VueComponentWrapper
							component={VueButton}
							id={"vue-button-object"}
						/>
					</div>

					<div>
						<div>VueUserInfo object</div>
						<VueComponentWrapper
							component={VueUserInfo}
							id={"vue-user-info-object"}
						/>
					</div>

					<div>
						<div>VueUserInfo path</div>
						<VueComponentWrapper
							component={"remoteVue/UserInfo"}
							id={"vue-user-info-path"}
						/>
					</div>
				</section>
			</div>
		</div>
	);
};

export default App;
