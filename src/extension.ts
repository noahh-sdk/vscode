
import { window, ExtensionContext, commands } from 'vscode';
import { setupConfig } from './config';
import * as noahh from './noahh/noahh';

export async function activate(context: ExtensionContext) {
	const channel = window.createOutputChannel('Noahh');
	
	// store globals
	setupConfig(context, channel);

	// setup noahh
	const res = await noahh.setup();
	if (res.isError()) {
		window.showErrorMessage(
			`Noahh: Unable to setup Noahh extension: ${res.unwrapErr()}`
		);
		return;
	}

	// register commands
	context.subscriptions.push(commands.registerCommand('noahh.launchGD', async () => {
		channel.appendLine('Launching Geometry Dash...');
		const res = await noahh.gd.launchGD();
		if (res.isError()) {
			window.showErrorMessage(`Unable to launch GD: ${res.unwrapErr()}`);
		}
	}));
}

export async function deactivate() {}